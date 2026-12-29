// Optional monthly support. Payment happens on Stripe's own page; the app never sees card details.
// The support page stays hidden until `link` is filled in.
export const SUPPORT = {
  price: "$0.99", // must match the price set in Stripe
  link: "", // Stripe Payment Link, e.g. https://buy.stripe.com/...
  manage: "", // Stripe customer portal link, where supporters cancel, e.g. https://billing.stripe.com/p/login/...
};
const https = (u) => /^https:\/\/[^\s"'<>]+$/.test(u);
export const supportReady = (s = SUPPORT) => https(s.link) && https(s.manage);
