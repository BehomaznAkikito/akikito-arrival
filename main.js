/* Akikito apt. Arrival Guide — behavior */
(function () {
  "use strict";

  var config = window.AKIKITO_CONFIG || {};

  // Wire every button to its configured URL; hide buttons whose URL is not
  // yet confirmed (empty string in config.js).
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    var url = (config[key] || "").trim();
    if (url) {
      el.href = url;
    } else {
      el.hidden = true;
    }
  });

  // Copy button: copies only the Japanese text inside the quotation marks.
  var copyBtn = document.getElementById("copy-taxi-btn");
  var taxiText = document.getElementById("taxi-jp-text");

  function markCopied(ok) {
    var original = "Copy the Japanese directions";
    copyBtn.textContent = ok ? "Copied ✓" : "Copy failed — please select the text above";
    copyBtn.classList.toggle("copied", ok);
    setTimeout(function () {
      copyBtn.textContent = original;
      copyBtn.classList.remove("copied");
    }, 2500);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  if (copyBtn && taxiText) {
    copyBtn.addEventListener("click", function () {
      var text = taxiText.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { markCopied(true); },
          function () { markCopied(fallbackCopy(text)); }
        );
      } else {
        markCopied(fallbackCopy(text));
      }
    });
  }
})();
