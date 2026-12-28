export function generateColumnName(
  cols: string[],
  num: number,
  startLetter: string = "",
  result: string[] = [],
  nextIndex: number = -1,
): string[] {
  const length = cols.length;
  for (let index = 0; index < length; index++) {
    result.push(startLetter + cols[index]);
  }
  if (num < result.length) {
    return result;
  } else {
    return generateColumnName(
      cols,
      num,
      result[nextIndex + 1],
      result,
      nextIndex + 1,
    );
  }
}
export function getColumnName(cols: string[], reference: number): string {
  if (cols[reference]) {
    return cols[reference];
  }
  let name = "";
  let n = reference + 1;
  while (n > 0) {
    n--;
    name = String.fromCharCode(65 + (n % 26)) + name;
    n = Math.floor(n / 26);
  }
  return name;
}
