// MCD y MCM
const a = 12, b = 18;
function mcd(x, y) {
  while(y) {
    let temp = y;
    y = x % y;
    x = temp;
  }
  return x;
}
function mcm(x, y) {
  return (x * y) / mcd(x, y);
}
console.log("MCD:", mcd(a, b));
console.log("MCM:", mcm(a, b));