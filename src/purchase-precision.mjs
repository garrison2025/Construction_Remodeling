// Exact decimal arithmetic for labeled purchase quantities. No runtime dependency.
// Preserve the original decimal input, not a binary floating-point intermediate.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n};
const ratio=(n,d=1n)=>{if(d===0n)throw Error('Coverage must be positive.');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return {n:n/g,d:d/g}};
export function decimal(value){
 const s=String(value).trim(),m=s.match(/^\+?(\d*\.?\d+|\d+\.)(?:e([+-]?\d+))?$/i);
 if(!m||s.length>160)throw Error('Use a decimal number with at most 160 characters.');
 const [whole,fraction='']=m[1].split('.'),exp=Number(m[2]||0)-fraction.length;
 if(!Number.isSafeInteger(exp)||Math.abs(exp)>400)throw Error('Decimal precision exceeds the supported range.');
 let n=BigInt((whole||'0')+fraction);return exp>=0?ratio(n*10n**BigInt(exp)):ratio(n,10n**BigInt(-exp));
}
export const add=(a,b)=>ratio(a.n*b.d+b.n*a.d,a.d*b.d);
export const mul=(a,b)=>ratio(a.n*b.n,a.d*b.d);
export const div=(a,b)=>ratio(a.n*b.d,a.d*b.n);
export function subtract(a,b){const r=ratio(a.n*b.d-b.n*a.d,a.d*b.d);if(r.n<0n)throw Error('Deductions cannot exceed gross quantity.');return r}
export const withAllowance=(a,w)=>mul(a,div(add(decimal(100),decimal(w)),decimal(100)));
export function purchaseCeil(a){if(a.n<0n)throw Error('Quantity must be non-negative.');let n=(a.n+a.d-1n)/a.d;if(n>BigInt(Number.MAX_SAFE_INTEGER))throw Error('Quantity exceeds supported precision.');return Number(n)}
export const sum=values=>values.reduce(add,decimal(0));
