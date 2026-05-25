export function toOptionalNumber(value) {
  if (value === "") {
    return null;
  }

  const number = Number(value);
  return Number.isNaN(number) ? null : number;
}
