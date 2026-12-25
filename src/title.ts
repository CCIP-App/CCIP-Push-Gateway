export function isValidTitle(title: unknown): title is string {
  return (
    typeof title === "string" &&
    title.trim().length > 0 &&
    [...title].length <= 1024 &&
    !/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u.test(title)
  );
}
