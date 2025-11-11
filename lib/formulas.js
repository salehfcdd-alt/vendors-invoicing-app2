
// نمونه توابع تبدیل‌شده از فرمول‌های اکسل
export function calculateVAT(amount, rate){ return +(amount * (rate/100)); }
export function sumRows(items){ return items.reduce((s,i)=> s + (i.amount||0), 0); }
