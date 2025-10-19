export const dollars = (c:number, currency="CAD") =>
  (c/100).toLocaleString(currency === "USD" ? "en-US" : "en-CA", { style:"currency", currency });
