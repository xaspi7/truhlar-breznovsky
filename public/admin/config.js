// Nastavení správy webu (Webyss Admin) pro tento web.
// Přihlášení a zápis do GitHubu zajišťuje DecapBridge (pozvánky e-mailem, přihlášení Googlem).
window.WEBYSS = {
  siteName: "Truhlářství Březnovský",
  isTest: false,
  branch: "main",
  dataDir: "src/data",
  mediaDir: "public/images",
  mediaUrl: "/images",
  auth: {
    base: "https://auth.decapbridge.com",
    authorize: "/sites/DOPLNIT-ID-WEBU-Z-DECAPBRIDGE/pkce",
    token: "/sites/DOPLNIT-ID-WEBU-Z-DECAPBRIDGE/token",
    clientId: ""
  },
  gateway: "https://gateway.decapbridge.com"
};
