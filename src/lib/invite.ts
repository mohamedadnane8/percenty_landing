// What the invite page says, in both languages. The words come from the invite-links board (words.py: web_*, og_*, gone_*);
// the ones marked "proposed" are new and wait for Adnane's approval (see the hand-over).
export type Lang = "en" | "fr";
export type Kind = "partner" | "challenge";

export const inviteText = {
  en: {
    // {name} is the sender's first name
    bubble: "{name} is waiting for you!",
    bubbleChallenge: "{name} challenges you!", // proposed
    bubbleNameless: "A friend is waiting for you!",
    h1: "{name} invited you to Percenty",
    h1Challenge: "{name} challenged you on Percenty", // proposed
    h1Nameless: "A friend invited you to Percenty", // proposed
    sub: "A free habit tracker built on tiny habits, with a friend in your corner.",
    step1: "Get the app",
    step2: "Come back to your message and tap the link again",
    storeSmall: "Download on the",
    store: "App Store",
    have: "Already have Percenty?",
    open: "Open the invite",
    codeLabel: "Or enter this code in the app",
    desktopH1: "Open this invite on your iPhone",
    desktopSub: "{name} invited you to Percenty. Scan the code with your iPhone's camera, or open the same link there.",
    desktopSubChallenge: "{name} challenged you on Percenty. Scan the code with your iPhone's camera, or open the same link there.", // proposed
    desktopSubNameless: "A friend invited you to Percenty. Scan the code with your iPhone's camera, or open the same link there.", // proposed
    android: "Percenty is on iPhone for now. Open this link on an iPhone to join.", // proposed
    goneBubble: "This invite isn't open anymore.",
    goneBody:
      "It was already used, taken back, or its 7 days ran out. Ask your friend for a new one: it takes them a few seconds.",
    ogTitle: "An invite is waiting for you",
    ogDesc: "Tiny habits, with a friend in your corner.",
  },
  fr: {
    bubble: "{name} vous attend !",
    bubbleChallenge: "{name} vous lance un défi !", // proposed
    bubbleNameless: "Un ami vous attend !",
    h1: "{name} vous invite sur Percenty",
    h1Challenge: "{name} vous a lancé un défi sur Percenty", // proposed
    h1Nameless: "Un ami vous invite sur Percenty", // proposed
    sub: "Une appli gratuite pour ancrer de petites habitudes, avec un ami à vos côtés.",
    step1: "Installez l'appli",
    step2: "Revenez à votre message et touchez de nouveau le lien",
    storeSmall: "Télécharger dans l'",
    store: "App Store",
    have: "Vous avez déjà Percenty ?",
    open: "Ouvrir l'invitation",
    codeLabel: "Ou saisissez ce code dans l'appli",
    desktopH1: "Ouvrez cette invitation sur votre iPhone", // proposed (the board draws English only)
    desktopSub:
      "{name} vous invite sur Percenty. Scannez le code avec l'appareil photo de votre iPhone, ou ouvrez le même lien depuis celui-ci.", // proposed
    desktopSubChallenge:
      "{name} vous a lancé un défi sur Percenty. Scannez le code avec l'appareil photo de votre iPhone, ou ouvrez le même lien depuis celui-ci.", // proposed
    desktopSubNameless:
      "Un ami vous invite sur Percenty. Scannez le code avec l'appareil photo de votre iPhone, ou ouvrez le même lien depuis celui-ci.", // proposed
    android: "Percenty n'est disponible que sur iPhone pour le moment. Ouvrez ce lien sur un iPhone pour rejoindre.", // proposed
    goneBubble: "Cette invitation n'est plus ouverte.",
    goneBody:
      "Elle a déjà servi, a été retirée, ou ses 7 jours sont passés. Demandez-en une nouvelle à votre ami : cela lui prend quelques secondes.",
    ogTitle: "Une invitation vous attend",
    ogDesc: "De petites habitudes, avec un ami à vos côtés.",
  },
} as const;

// Crockford Base32 without I, L, O, U. Typed codes may use either case, dashes, and I/L for 1 and O for 0.
export function normalizeCode(raw: string): string | null {
  const code = decodeURIComponent(raw)
    .replace(/-/g, "")
    .toUpperCase()
    .replace(/[IL]/g, "1")
    .replace(/O/g, "0");
  return /^[0-9A-HJKMNP-TV-Z]{12}$/.test(code) ? code : null;
}

export const formatCode = (code: string) => `${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8)}`;
