// Google Analytics for tune.dating. The pages about deletion, removal requests and health data do not load it.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

// The consent defaults must come before "config". The more specific region wins:
// https://developers.google.com/tag-platform/security/guides/consent
gtag("consent", "default", {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "granted"
});
// The European Economic Area, the United Kingdom and Switzerland: no cookies.
gtag("consent", "default", {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
  region: [
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
    "PL", "PT", "RO", "SK", "SI", "ES", "SE",
    "IS", "LI", "NO",
    "GB", "CH",
    // Parts of the European Union that have their own country code.
    "AX", "GF", "GP", "MQ", "MF", "YT", "RE"
  ]
});

gtag("js", new Date());

(function () {
  var config = {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  };
  // A page without the tag can be the previous page, so the address of a previous page of this site is not sent.
  if (document.referrer.indexOf(location.origin + "/") === 0) config.page_referrer = location.origin + "/";
  gtag("config", "G-ZKVFRZ5TDE", config);
})();
