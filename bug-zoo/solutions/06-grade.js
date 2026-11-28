// Bug: the conditions are in the wrong order. A score of 95 is also `>= 50`,
// so the first branch takes it and the second branch can never run.
// Fix: test the most specific condition first.

export function grade(score) {
  if (score >= 90) {
    return "excellent";
  } else if (score >= 50) {
    return "pass";
  } else {
    return "fail";
  }
}
