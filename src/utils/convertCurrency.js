export function convertCurrency(value, rate) {
  return (parseFloat(value) * rate).toFixed(2);
}
