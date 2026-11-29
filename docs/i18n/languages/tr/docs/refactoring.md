# Refactoring

> Bu sayfa bir makine çevirisidir. Ana dili Türkçe olan bir okur henüz gözden geçirmedi. Esas alınacak metin İngilizce metindir.

"Refactor" etmek, kodun ("code") ne yaptığını değiştirmeden nasıl yazıldığını değiştirmek demektir. Ad da yöntem de Martin Fowler'ın [Refactoring](https://refactoring.com/) kitabından gelir.

İki kural var.

1. Önce testler. Yalnızca çalışan ve testleri geçen kodu refactor et. Yeni kodun hâlâ eski kodla aynı şeyi yapıp yapmadığını testler söyler. Testler olmadan içinden çıkılmaz bir karmaşaya düşebilirsin.
2. Tek bir küçük değişiklik yap, sonra testleri çalıştır. Bir test başarısız olursa nedeni son değişikliktir. Onu geri al ve daha küçük bir değişiklik dene.

## Başlangıç noktası

[3. görevdeki](../../../../../task-3/README.md) düzeltilmiş `countVowels`. Sekiz testin hepsi geçiyor.

```js
export function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    const letter = text[i].toLowerCase();

    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      count++;
    }
  }

  return count;
}
```

Kaynak: [task-3/fixed/countVowels-minimal.js, 4. satırdan 22. satıra kadar](../../../../../task-3/fixed/countVowels-minimal.js#L4-L22).

Kod çalışıyor. Nasıl yazıldığına dair üç şey daha iyi olabilir ve her biri kendi adımında ele alınıyor.

## 1. adım: beş koşul veriye dönüşüyor

Beş karşılaştırma tek bir şey söylüyor: "Bu harf sesli harfler listesinde mi?" Liste bir string olabilir ve bu denetimi [`includes`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes) yapabilir.

```js
const VOWELS = "aeiou";

export function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    const letter = text[i].toLowerCase();

    if (VOWELS.includes(letter)) {
      count++;
    }
  }

  return count;
}
```

Kaynak: [task-3/refactoring/step-1.js](../../../../../task-3/refactoring/step-1.js).

Döngü ("loop") değiştirilmedi. Bir sonraki adıma geçmeden önce testleri çalıştır.

## 2. adım: indeks ortadan kalkıyor

Döngü `i` değişkenini tek bir amaçla kullanıyor: her harfi almak. Bir [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) döngüsü her harfi doğrudan verir.

```js
const VOWELS = "aeiou";

export function countVowels(text) {
  let count = 0;

  for (const letter of text) {
    if (VOWELS.includes(letter.toLowerCase())) {
      count++;
    }
  }

  return count;
}
```

Kaynak: [task-3/refactoring/step-2.js](../../../../../task-3/refactoring/step-2.js).

Ne `i` var ne `<` ne de `.length`. 3. görevdeki off-by-one hatası ("off-by-one error", yani bir adım fazla ya da eksik) bu döngüde yazılamaz.

## 3. adım: koşul denetimi bir ad kazanıyor

Koşul bir soruyu cevaplıyor: bu harf sesli harf mi? Küçük bir fonksiyon ("function") bu soruyu adı olarak taşıyabilir. Bu refactoring'e "[Extract Function](https://refactoring.com/catalog/extractFunction.html)" denir.

```js
const VOWELS = "aeiou";

function isVowel(letter) {
  return VOWELS.includes(letter.toLowerCase());
}

export function countVowels(text) {
  let count = 0;

  for (const letter of text) {
    if (isVowel(letter)) {
      count++;
    }
  }

  return count;
}
```

Kaynak: [task-3/refactoring/step-3.js](../../../../../task-3/refactoring/step-3.js).

Döngü artık neredeyse ifade ettiği cümle gibi okunuyor: metnin her harfi için, harf sesli harfse onu say.

## Doğrulama

Aynı sekiz test vakası ("test case"), üç adımın her birinde çalışır.

```bash
npm run task3:refactoring
```

```
 Test Files  1 passed (1)
      Tests  24 passed (24)
```

Sekiz test vakası, üç sürüm, 24 sonuç. Hiçbiri değişmedi.

## Ne zaman refactor etmemelisin

- Bir test başarısız oluyor. Önce bug'ı (yazılım hatası) düzelt.
- Kodun testi yok. Önce testleri yaz.
- Bir bug düzeltmesinin ortasındasın. Düzeltmeyi bitir, testlerin geçtiğini gör, sonra refactor et.
