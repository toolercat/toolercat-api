// Decline-aware retry policy for recurring payments. Node 18+.
// Loads all decline codes once, then decides per decline whether to retry and what to tell the customer.
const res = await fetch('https://toolercat.com/api/v1/decline-codes');
const codes = new Map((await res.json()).data.map(d => [d.code.toLowerCase(), d]));

export function onDecline(code, attempt) {
  const d = codes.get(String(code).toLowerCase());
  if (!d) return { retry: false, message: 'Your payment was declined. Please try another card.' };
  const schedule = [1, 3, 7];   // days after the first failure
  return {
    retry: d.type === 'soft' && attempt < schedule.length,
    retryInDays: schedule[attempt] ?? null,
    message: d.customer_message,
    note: `${d.scheme} ${d.code} ${d.title}: ${d.merchant_action}`,
  };
}

console.log(onDecline('51', 0));
console.log(onDecline('do_not_honor', 2));
console.log(onDecline('04', 0));
