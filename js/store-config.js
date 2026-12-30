/**
 * Evergreen Spiritual Soul-Path Coaching Academy — single site config.
 *
 * Change outbound links, payment links, and form endpoints only in this file.
 *
 * Stripe Payment Links are unset. A buy button appears only when
 * stripePaymentLink is a non-empty URL AND status is "available".
 *
 * How to go live for a membership:
 * 1. Create a Stripe Payment Link for that offer in the Stripe Dashboard.
 * 2. Paste the full https://buy.stripe.com/... URL into stripePaymentLink.
 * 3. Change status from "coming-soon" to "available".
 * 4. Commit and push. Do not put Stripe secret keys in this repository.
 *
 * Contact and signup forms stay hidden until the matching endpoint is a
 * non-empty URL. Until then the site shows a contact placeholder, not a
 * form that would silently fail.
 *
 * Replace contactEmail and mailingAddress when the real details are known.
 * Leave them null to keep the marked placeholders visible.
 */
window.SOUL_PATH_CONFIG = {
  siteName: "Evergreen Spiritual Soul-Path Coaching Academy",
  contactEmail: null,
  mailingAddress: null,
  contactEmailPlaceholder: "[BUSINESS CONTACT EMAIL]",
  mailingAddressPlaceholder: "[BUSINESS MAILING ADDRESS]",
  contactFormEndpoint: null,
  signupFormEndpoint: null,
  simplyBookUrl: "https://rsp3642895250.simplybook.it/v2/",
  offers: {
    seeker: {
      name: "Seeker Tier",
      price: "$29/month",
      status: "coming-soon",
      stripePaymentLink: null
    },
    pathfinder: {
      name: "Pathfinder Tier",
      price: "$59/month",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "soul-mastery": {
      name: "Soul Mastery Tier",
      price: "$99/month",
      status: "coming-soon",
      stripePaymentLink: null
    }
  }
};
