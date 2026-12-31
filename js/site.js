(function () {
  function config() {
    return window.SOUL_PATH_CONFIG || null;
  }

  function rootPath() {
    return document.body.getAttribute("data-root") || "";
  }

  function contactPath() {
    return rootPath() + "contact/";
  }

  function bookingPath() {
    return rootPath() + "booking/";
  }

  function offerRecord(slug) {
    var site = config();
    return site && site.offers ? site.offers[slug] : null;
  }

  function isBuyable(offer) {
    return Boolean(
      offer &&
        offer.status === "available" &&
        typeof offer.stripePaymentLink === "string" &&
        offer.stripePaymentLink.trim() !== ""
    );
  }

  function bookingUrl() {
    var site = config();
    if (!site || typeof site.bookingUrl !== "string") {
      return "";
    }
    return site.bookingUrl.trim();
  }

  function applyBuyButtons() {
    document.querySelectorAll("[data-buy-offer]").forEach(function (slot) {
      var offer = offerRecord(slot.getAttribute("data-buy-offer"));
      slot.innerHTML = "";
      if (isBuyable(offer)) {
        var link = document.createElement("a");
        link.className = "button";
        link.href = offer.stripePaymentLink;
        link.rel = "noopener noreferrer";
        link.textContent = "Join with Stripe";
        slot.appendChild(link);
        return;
      }
      var box = document.createElement("div");
      box.className = "coming-soon";
      box.innerHTML =
        "<p><strong>Checkout coming soon.</strong></p>" +
        "<p class=\"meta\">A Stripe Payment Link is not set yet. No payment is taken on this site today.</p>";
      var contact = document.createElement("a");
      contact.className = "button button-secondary";
      contact.href = contactPath();
      contact.textContent = "Ask about this membership";
      box.appendChild(contact);
      slot.appendChild(box);
    });
  }

  function applyWorkbookLinks() {
    var site = config();
    if (!site || !site.workbooks) {
      return;
    }
    document.querySelectorAll("[data-workbook]").forEach(function (link) {
      var item = site.workbooks[link.getAttribute("data-workbook")];
      if (item && item.url) {
        link.href = item.url;
        link.rel = "noopener noreferrer";
      }
    });
  }

  function applyBookingActions() {
    var url = bookingUrl();
    document.querySelectorAll("[data-booking-action]").forEach(function (slot) {
      var link = slot;
      if (slot.tagName !== "A") {
        slot.innerHTML = "";
        link = document.createElement("a");
        link.className = "button";
        slot.appendChild(link);
      }
      if (url) {
        link.href = url;
        link.rel = "noopener noreferrer";
        link.target = "_blank";
        link.textContent = "Book a session";
      } else {
        link.removeAttribute("target");
        link.removeAttribute("rel");
        link.href = slot.getAttribute("data-fallback") === "booking" ? bookingPath() : contactPath();
        link.textContent = "Request a session";
      }
    });

    document.querySelectorAll("[data-booking-nav]").forEach(function (link) {
      if (url) {
        link.href = url;
        link.rel = "noopener noreferrer";
        link.target = "_blank";
        link.textContent = "Book a session";
      } else {
        link.removeAttribute("target");
        link.removeAttribute("rel");
        link.href = bookingPath();
        link.textContent = "Request a session";
      }
    });

    document.querySelectorAll("[data-booking-status]").forEach(function (node) {
      if (url) {
        node.textContent = "Use the booking link to choose a time.";
      } else {
        node.textContent =
          "Online scheduling is not connected yet. Request a session and the academy can reply once a contact method is published.";
      }
    });
  }

  function fillContactDetails() {
    var site = config();
    if (!site) {
      return;
    }
    document.querySelectorAll("[data-contact-email]").forEach(function (node) {
      node.innerHTML = "";
      if (site.contactEmail) {
        var link = document.createElement("a");
        link.href = "mailto:" + site.contactEmail;
        link.textContent = site.contactEmail;
        node.appendChild(link);
      } else {
        var mark = document.createElement("span");
        mark.className = "placeholder";
        mark.textContent = site.contactEmailPlaceholder || "[BUSINESS CONTACT EMAIL]";
        node.appendChild(mark);
      }
    });
    document.querySelectorAll("[data-mailing-address]").forEach(function (node) {
      node.innerHTML = "";
      if (site.mailingAddress) {
        node.textContent = site.mailingAddress;
      } else {
        var mark = document.createElement("span");
        mark.className = "placeholder";
        mark.textContent = site.mailingAddressPlaceholder || "[BUSINESS MAILING ADDRESS]";
        node.appendChild(mark);
      }
    });
  }

  function endpointReady(value) {
    return typeof value === "string" && value.trim() !== "";
  }

  function buildForm(kind, endpoint) {
    var form = document.createElement("form");
    form.className = "site-form";
    form.method = "post";
    form.action = endpoint;

    function addField(labelText, name, type, required) {
      var label = document.createElement("label");
      label.textContent = labelText;
      var input = type === "textarea" ? document.createElement("textarea") : document.createElement("input");
      if (type === "textarea") {
        input.rows = 5;
      } else {
        input.type = type;
      }
      input.name = name;
      if (required) {
        input.required = true;
      }
      label.appendChild(input);
      form.appendChild(label);
    }

    if (kind === "contact") {
      addField("Name", "name", "text", true);
      addField("Email", "email", "email", true);
      addField("Message", "message", "textarea", true);
    } else {
      addField("Email", "email", "email", true);
    }

    var submit = document.createElement("button");
    submit.className = "button";
    submit.type = "submit";
    submit.textContent = kind === "contact" ? "Send message" : "Send me the free guide";
    form.appendChild(submit);
    return form;
  }

  function applyForms() {
    var site = config();
    if (!site) {
      return;
    }
    document.querySelectorAll("[data-contact-form]").forEach(function (slot) {
      slot.innerHTML = "";
      if (endpointReady(site.contactFormEndpoint)) {
        slot.appendChild(buildForm("contact", site.contactFormEndpoint.trim()));
        return;
      }
      var box = document.createElement("div");
      box.className = "signup-placeholder";
      box.innerHTML =
        "<p><strong>The contact form is not connected yet.</strong></p>" +
        "<p>No form endpoint is set, so this page does not show a form that would fail silently.</p>" +
        "<p>Email: <span data-contact-email></span><br>Mail: <span data-mailing-address></span></p>";
      slot.appendChild(box);
    });
    document.querySelectorAll("[data-signup-form]").forEach(function (slot) {
      slot.innerHTML = "";
      if (endpointReady(site.signupFormEndpoint)) {
        slot.appendChild(buildForm("signup", site.signupFormEndpoint.trim()));
        return;
      }
      var box = document.createElement("div");
      box.className = "signup-placeholder";
      box.innerHTML =
        "<p><strong>Email signup is not connected yet.</strong></p>" +
        "<p>The free practice guide is already on the site. A signup form will appear here after an endpoint is added to the config file.</p>" +
        "<p><a href=\"" + rootPath() + "daily-spiritual-practice-for-beginners/\">Read the free guide</a></p>";
      slot.appendChild(box);
    });
  }

  function bindNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) {
      return;
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function ready() {
    applyBuyButtons();
    applyWorkbookLinks();
    applyBookingActions();
    applyForms();
    fillContactDetails();
    bindNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
  } else {
    ready();
  }
})();
