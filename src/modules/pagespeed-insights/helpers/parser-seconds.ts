export function parseSeconds(str = '0.00 s') {
  const num = parseFloat(str.replace(/[^\d.]/g, ''));
  return isNaN(num) ? null : num;
}
