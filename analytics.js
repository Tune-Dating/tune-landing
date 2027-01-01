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

// The tag always sends document.referrer: it ignores "page_referrer" here. So each page without the tag has a referrer
// policy that hides its address from the next page.
gtag("config", "G-ZKVFRZ5TDE", {
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});
