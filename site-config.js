// No Envelopes site settings. Change these without touching index.html.
window.SITE_CONFIG = {
  // Web3Forms key. Each signup is emailed to the address this key belongs to.
  // This is the same Now/Here key sipcode.co uses. Swap in a new one from web3forms.com any time.
  FORM_ACCESS_KEY: "2506990b-59b1-44e3-99b2-cc6444324005",
  // Numeric ID from Meta Events Manager. Leave blank until you run ads.
  META_PIXEL_ID: "",
  // Google Analytics measurement ID (G-XXXXXXX). Leave blank until you have one.
  GA_ID: ""
};
(() => {
  const c = window.SITE_CONFIG, add = src => { const s = document.createElement("script"); s.async = true; s.src = src; document.head.append(s) };
  if (c.META_PIXEL_ID) { const n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; window._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = []; add("https://connect.facebook.net/en_US/fbevents.js"); fbq("init", c.META_PIXEL_ID); fbq("track", "PageView") }
  if (c.GA_ID) { window.dataLayer = []; window.gtag = function () { dataLayer.push(arguments) }; gtag("js", new Date()); gtag("config", c.GA_ID); add("https://www.googletagmanager.com/gtag/js?id=" + c.GA_ID) }
})();
