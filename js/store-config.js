/**
 * Evergreen Spiritual Soul-Path Coaching Academy — single site config.
 *
 * Change outbound links, payment links, booking, and form endpoints only here.
 *
 * Membership checkout:
 * A Stripe button appears only when stripePaymentLink is a non-empty URL
 * AND status is "available". Leave stripePaymentLink null until a real
 * Payment Link exists. Do not put Stripe secret keys in this repository.
 *
 * Booking:
 * Set bookingUrl to a live scheduling link when one exists.
 * Leave it null to show the "Request a session" fallback.
 * The old SimplyBook page is not used.
 *
 * Forms:
 * Contact and signup forms stay hidden until the matching endpoint is a
 * non-empty URL. Until then the site shows a placeholder, not a form that
 * would silently fail.
 *
 * Contact details:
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
  bookingUrl: null,
  offers: {
    seeker: {
      name: "Seeker",
      price: "$29/month",
      status: "coming-soon",
      stripePaymentLink: null
    },
    pathfinder: {
      name: "Pathfinder",
      price: "$59/month",
      status: "coming-soon",
      stripePaymentLink: null
    },
    "soul-mastery": {
      name: "Soul Mastery",
      price: "$99/month",
      status: "coming-soon",
      stripePaymentLink: null
    }
  },
  workbooks: {
    "repair-ritual": {
      name: "The Repair Ritual: Self-Guided Couples Workbook",
      price: "$37",
      url: "https://whop.com/the-witch-ology-and-alchemy-institution/the-repair-ritual-workbook/"
    },
    "rewire-gently": {
      name: "Rewire Gently: Self-Guided Workbook for Habits, Attention & Kind Restarts",
      price: "$24",
      url: "https://whop.com/the-witch-ology-and-alchemy-institution/rewire-gently-workbook/"
    },
    "casting-the-circle": {
      name: "Casting the Circle: Ritual Grammar I Starter Workbook",
      price: "$29",
      url: "https://whop.com/the-witch-ology-and-alchemy-institution/casting-the-circle-starter-workbook/"
    }
  }
};
