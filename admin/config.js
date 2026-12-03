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
    authorize: "/sites/361c583b-0a8b-4c84-914f-37841c6633ec/pkce",
    token: "/sites/361c583b-0a8b-4c84-914f-37841c6633ec/token",
    clientId: ""
  },
  gateway: "https://gateway.decapbridge.com"
};
