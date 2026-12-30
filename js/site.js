(function () {
  function config() {
    return window.SOUL_PATH_CONFIG || null;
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

  function contactPath() {
    var root = document.body.getAttribute("data-root") || "";
    return root + "contact/";
  }

  function applyBuyButtons() {
    document.querySelectorAll("[data-buy-offer]").forEach(function (slot) {
      var slug = slot.getAttribute("data-buy-offer");
      var offer = offerRecord(slug);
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
      var title = document.createElement("p");
      title.innerHTML = "<strong>Checkout coming soon.</strong>";
      var detail = document.createElement("p");
      detail.className = "meta";
      detail.textContent =
        "Stripe Payment Links are not set yet. Use the contact page to ask about this membership. No payment is taken on this site today.";
      var contact = document.createElement("a");
      contact.className = "button button-secondary";
      contact.href = contactPath();
      contact.textContent = "Contact about membership";
      box.appendChild(title);
      box.appendChild(detail);
      box.appendChild(contact);
      slot.appendChild(box);
    });
  }

  function fillContactDetails() {
    var site = config();
    if (!site) {
      return;
    }
    document.querySelectorAll("[data-contact-email]").forEach(function (node) {
      if (site.contactEmail) {
        node.innerHTML = "";
        var link = document.createElement("a");
        link.href = "mailto:" + site.contactEmail;
        link.textContent = site.contactEmail;
        node.appendChild(link);
      } else {
        node.innerHTML = "";
        var mark = document.createElement("span");
        mark.className = "placeholder";
        mark.textContent = site.contactEmailPlaceholder || "[BUSINESS CONTACT EMAIL]";
        node.appendChild(mark);
      }
    });
    document.querySelectorAll("[data-mailing-address]").forEach(function (node) {
      if (site.mailingAddress) {
        node.textContent = site.mailingAddress;
      } else {
        node.innerHTML = "";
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
    form.setAttribute("accept-charset", "utf-8");

    function addField(labelText, name, type, required) {
      var label = document.createElement("label");
      label.textContent = labelText;
      var input = type === "textarea" ? document.createElement("textarea") : document.createElement("input");
      if (type !== "textarea") {
        input.type = type;
      } else {
        input.rows = 5;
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
      addField("Subject", "subject", "text", false);
      addField("Message", "message", "textarea", true);
    } else {
      addField("Email", "email", "email", true);
    }

    var submit = document.createElement("button");
    submit.className = "button";
    submit.type = "submit";
    submit.textContent = kind === "contact" ? "Send message" : "Sign up";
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
        "<p>A form endpoint has not been set in <code>js/store-config.js</code>, so this page does not show a form that would fail silently.</p>" +
        "<p>Email: <span data-contact-email></span><br>Mail: <span data-mailing-address></span></p>" +
        "<p>You can also book a session from the <a href=\"" +
        (document.body.getAttribute("data-root") || "") +
        "booking/\">Booking</a> page.</p>";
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
        "<p>A signup endpoint has not been chosen. This slot stays empty of a live form until <code>signupFormEndpoint</code> is set in <code>js/store-config.js</code>.</p>";
      slot.appendChild(box);
    });
  }

  function simplyBookUrl() {
    var site = config();
    return site && site.simplyBookUrl ? site.simplyBookUrl : "https://rsp3642895250.simplybook.it/v2/";
  }

  function applyBookingLinks() {
    document.querySelectorAll("[data-simplybook-link]").forEach(function (link) {
      link.href = simplyBookUrl();
      link.rel = "noopener noreferrer";
    });
  }

  function renderBookingEmbed() {
    var host = document.getElementById("booking-embed");
    if (!host) {
      return;
    }
    host.innerHTML = "";
    var accepted = window.SoulPathConsent && window.SoulPathConsent.hasAccepted();
    if (!accepted) {
      var note = document.createElement("div");
      note.className = "note";
      note.innerHTML =
        "<p>The SimplyBook calendar is a third-party embed. It loads only after you choose Accept on the cookie banner. Use the booking link above if you prefer not to load the embed.</p>";
      host.appendChild(note);
      return;
    }
    var iframe = document.createElement("iframe");
    iframe.className = "booking-frame";
    iframe.title = "SimplyBook coaching calendar";
    iframe.src = simplyBookUrl();
    iframe.loading = "lazy";
    host.appendChild(iframe);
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
    applyForms();
    fillContactDetails();
    applyBookingLinks();
    bindNav();
    if (window.SoulPathConsent) {
      window.SoulPathConsent.loadIfAccepted(renderBookingEmbed);
    }
    renderBookingEmbed();
    document.addEventListener("soulpath:consent", function () {
      renderBookingEmbed();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
  } else {
    ready();
  }
})();
