import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import mermaid from "astro-mermaid";
import starlightLinksValidator from "starlight-links-validator";

// The pages of this site are made from the Markdown files of the repo.
// scripts/sync.mjs copies them into src/content/docs before the site starts.
// English is the root language. A translation is a folder in docs/i18n/languages/.
// A page that has no translation yet shows in English, with a notice.
// The languages are in the order of their English names. Each one is named in its own script.

// `npm run site` (scripts/site.mjs) sets SITE_FOR_TRAINEES and builds without a log.
// Its build skips the link check, which prints a report. Every other build (`npm run site:build`) checks the links.
const checkLinks = process.env.SITE_FOR_TRAINEES !== "1";

export default defineConfig({
  devToolbar: { enabled: false },
  integrations: [
    mermaid({ autoTheme: true }),
    starlight({
      title: {
        en: "Debugging deep dive",
        ar: "التعمّق في تصحيح الأخطاء",
        fa: "نگاهی عمیق به اشکال‌زدایی",
        ru: "Отладка: глубокое погружение",
        tr: "Derinlemesine hata ayıklama",
        uk: "Глибоке занурення в налагодження",
      },
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        ar: { label: "العربية", lang: "ar", dir: "rtl" },
        fa: { label: "فارسی", lang: "fa", dir: "rtl" },
        ru: { label: "Русский", lang: "ru" },
        tr: { label: "Türkçe", lang: "tr" },
        uk: { label: "Українська", lang: "uk" },
      },
      customCss: [
        "@fontsource/ibm-plex-sans-arabic/400.css",
        "@fontsource/ibm-plex-sans-arabic/600.css",
        "@fontsource/vazirmatn/400.css",
        "@fontsource/vazirmatn/600.css",
        "./src/styles/custom.css",
      ],
      sidebar: [
        {
          label: "Debugging deep dive",
          translations: {
            ar: "التعمّق في تصحيح الأخطاء",
            fa: "نگاهی عمیق به اشکال‌زدایی",
            ru: "Отладка: глубокое погружение",
            tr: "Derinlemesine hata ayıklama",
            uk: "Глибоке занурення в налагодження",
          },
          link: "/",
        },
        // A slug takes its sidebar name from the page title in the reader's language.
        // A page with no translation yet keeps its English title.
        { slug: "task-3" },
        { slug: "bug-zoo" },
        { slug: "docs/the-loop" },
        { slug: "docs/toolbox" },
        { slug: "docs/refactoring" },
        { slug: "docs/frameworks" },
        { slug: "docs/resources" },
      ],
      // A link from a translated page to a page that is not translated yet is correct:
      // the reader gets the English page with a notice.
      plugins: checkLinks ? [starlightLinksValidator({ errorOnFallbackPages: false })] : [],
    }),
  ],
});
