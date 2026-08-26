
(function () {
  var url = (window.BREAKGLASS && window.BREAKGLASS.checkoutUrl) || "";
  document.querySelectorAll(".js-buy").forEach(function (el) {
    if (url) {
      el.setAttribute("href", url);
      el.removeAttribute("aria-disabled");
    } else {
      el.setAttribute("href", "kit.html#checkout-pending");
    }
  });
  var form = document.getElementById("waitlist");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = (document.getElementById("email") || {}).value || "";
    var tenant = (document.getElementById("tenant") || {}).value || "";
    var status = document.getElementById("waitlist-status");
    if (!email || email.indexOf("@") < 0) {
      if (status) status.textContent = "That does not look like an email address.";
      return;
    }
    var rows = [];
    try { rows = JSON.parse(localStorage.getItem("breakglass-waitlist") || "[]"); } catch (err) { rows = []; }
    rows.push({ email: email, tenant: tenant, at: new Date().toISOString() });
    localStorage.setItem("breakglass-waitlist", JSON.stringify(rows));
    if (status) status.textContent = "You are on the waitlist. Contact Microsoft now through official channels. We cannot unlock the tenant.";
    form.reset();
  });
})();
