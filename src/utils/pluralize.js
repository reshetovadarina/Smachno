export function pluralize(count, forms) {
  const n = Math.abs(Number(count)) || 0
  const mod100 = n % 100
  const mod10 = n % 10

  if (mod100 >= 11 && mod100 <= 19) {
    return forms[2]
  }

  if (mod10 === 1) {
    return forms[0]
  }

  if (mod10 >= 2 && mod10 <= 4) {
    return forms[1]
  }

  return forms[2]
}
