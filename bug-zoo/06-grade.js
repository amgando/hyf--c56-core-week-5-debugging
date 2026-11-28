// Returns the grade for a score from 0 to 100.
//   90 or more: "excellent"
//   50 or more: "pass"
//   less than 50: "fail"

export function grade(score) {
  if (score >= 50) {
    return "pass";
  } else if (score >= 90) {
    return "excellent";
  } else {
    return "fail";
  }
}
