/**
 * SuperCord Web — Diccionario i18n centralizado (ES / EN / PT / FR)
 * Detecta automáticamente el idioma del navegador (o preferencia guardada en localStorage)
 * y notifica cambios mediante el evento `supercord:lang-change`.
 */

export let ACTIVE_LANG = "es";
export const AVAILABLE_LANGS = ["es", "en", "pt", "fr"];
const LANG_STORAGE_KEY = "supercord_web_lang";

export const I18N = {
  es: {
    langCode: "ES",
    langLabel: "Español",
    langSwitcherAria: "Cambiar idioma",
    meta: {
      title: "SuperCord — Las mejoras que Discord necesita para ser perfecto",
      description:
        "Desbloquea los límites de Discord gratis y sin abusar de sus APIs: envíos sin límite, pantalla 4K 120 FPS por GPU, Watch Together sin anuncios, vídeos locales y Stremio en llamada."
    },
    scene1: {
      creatorLabel: "creador:",
      fromPrefix: "De...",
      authorSuffix: "avyn",
      brandSuffix: "uperCord",
      ctaFeatures: "Ver características principales",
      skipToDownload: "Ir a descargas",
      replayLabel: "Repetir intro",
      phaseNotice: "Fase 1 lista — las 5 tarjetas animadas llegan en la Fase 2"
    },
    scene2: {
      viewBtn: "Ver",
      backBtn: "Volver",
      nextBtn: "Ir a SuperCord",
      cards: [
        {
          id: "unlimited-files",
          plugin: "DiscordP2P",
          accent: "aqua",
          title: "Envíos sin límite de tamaño",
          subtitle: null
        },
        {
          id: "screenshare-4k",
          plugin: "ScreenShare Enhanced",
          accent: "aqua",
          title: "Pantalla a 4k 120 FPS y mínimo consumo",
          subtitle: null
        },
        {
          id: "watch-together",
          plugin: "CinemaCord",
          accent: "aqua",
          title: "Watch Together real y sin anuncios",
          subtitle: null
        },
        {
          id: "local-cinema",
          plugin: "CinemaCord",
          accent: "aqua",
          title: "Tus vídeos locales, en grupo",
          subtitle: "Reproduce archivos de tu PC con todos a la vez."
        },
        {
          id: "stremio-connect",
          plugin: "CinemaCord",
          accent: "purple",
          title: "Conexión directa con Stremio",
          subtitle: "Tu catálogo y subtítulos dentro de la llamada."
        }
      ]
    },
    videoModal: {
      closeLabel: "Cerrar vista previa",
      pendingTitle: "Vista previa en vídeo próximamente",
      pendingSub: "Reproductor silencioso preparado para cuando se añada la grabación."
    },
    linuxModal: {
      title: "Instalar en Linux",
      desc: "Pega este comando en tu terminal para todas las distribuciones:",
      cmd: "curl -fsSL https://mvp-savyn.github.io/SuperCord/install.sh | bash",
      copyLabel: "Copiar comando de instalación para Linux",
      copiedTip: "Copiado",
      copyFailTip: "Error al copiar",
      debLabel: "SuperCord-Linux.deb",
      rpmLabel: "SuperCord-Linux.rpm",
      closeLabel: "Cerrar ventana de Linux"
    },
    donateModal: {
      title: "¿Me echas una monedilla?",
      desc: "SuperCord es una idea hecha para romper todas las barreras de pago de Discord y hacer la red perfecta para ver películas con tus amigos. Está pensado entre otras cosas para que todos puedan disfrutar de la mejor experiencia sin pagar... ¡Pero si me tiras una monedilla sabré que te ha sido realmente útil y seguiré trabajando!🫧",
      kofiLabel: "Invítame a un café (Ko-fi)",
      kofiUrl: "https://ko-fi.com/t0xic4rea",
      paypalLabel: "Donar con PayPal",
      paypalUrl: "https://paypal.me/T0xicArea",
      closeLabel: "Cerrar ventana de donaciones"
    },
    scene3: {
      brandTitle: "SuperCord",
      tagline: "Las mejoras que Discord necesita para ser perfecto.",
      backToFeatures: "Características",
      donateBtn: "Apoyar",
      downloadWindows: "Descargar para Windows (.exe)",
      downloadMac: "Descargar para macOS (.pkg)",
      downloadLinux: "Instalar en Linux",
      shortWindows: "Windows (.exe)",
      shortMac: "macOS (.pkg)",
      shortLinux: "Linux",
      catalogTitle: "Catálogo de plugins",
      mobileCatalogBtn: "Ver catálogo de plugins",
      closeCatalogLabel: "Cerrar catálogo",
      repoAria: "Repositorio de SuperCord en GitHub",
      catalogLabel: "Plugins oficiales · Auto-actualizable desde GitHub",
      catalogLoading: "Cargando plugins oficiales desde GitHub…",
      catalogEmpty: "No se pudo cargar el catálogo de GitHub en este momento.",
      authorName: "Savyn",
      authorHandle: "@MVP-Savyn",
      authorManifesto:
        "He creado SuperCord para desbloquear los límites principales de Discord, convirtiéndolo en lo que debería ser desde un principio. Todo funciona de forma gratuita y sin abusar de las API de discord.",
      creditsLead: "Construido sobre tecnología abierta",
      legalNotice:
        "SuperCord es un proyecto independiente y gratuito, sin afiliación ni respaldo de Discord Inc., Vencord ni Equicord. Las donaciones son voluntarias para apoyar el desarrollo.",
      credits: [
        { name: "Vencord", url: "https://vencord.dev/" },
        { name: "Equicord", url: "https://equicord.org/" },
        {
          name: "Cloudflare Tunnels",
          url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/"
        },
        { name: "Rust / str0m", url: "https://github.com/algesten/str0m" },
        { name: "Stremio / OpenSubtitles", url: "https://www.stremio.com/" }
      ]
    }
  },
  en: {
    langCode: "EN",
    langLabel: "English",
    langSwitcherAria: "Change language",
    meta: {
      title: "SuperCord — The upgrades Discord needs to be perfect",
      description:
        "Unlock Discord's limits for free without abusing its APIs: unlimited file transfers, GPU 4K 120 FPS screen sharing, ad-free Watch Together, local videos, and Stremio inside calls."
    },
    scene1: {
      creatorLabel: "creator:",
      fromPrefix: "By...",
      authorSuffix: "avyn",
      brandSuffix: "uperCord",
      ctaFeatures: "See main features",
      skipToDownload: "Go to download",
      replayLabel: "Replay intro",
      phaseNotice: "Phase 1 ready — the 5 animated cards arrive in Phase 2"
    },
    scene2: {
      viewBtn: "View",
      backBtn: "Back",
      nextBtn: "Go to SuperCord",
      cards: [
        {
          id: "unlimited-files",
          plugin: "DiscordP2P",
          accent: "aqua",
          title: "Unlimited file size transfers",
          subtitle: null
        },
        {
          id: "screenshare-4k",
          plugin: "ScreenShare Enhanced",
          accent: "aqua",
          title: "4K 120 FPS screen share, minimal usage",
          subtitle: null
        },
        {
          id: "watch-together",
          plugin: "CinemaCord",
          accent: "aqua",
          title: "True ad-free Watch Together",
          subtitle: null
        },
        {
          id: "local-cinema",
          plugin: "CinemaCord",
          accent: "aqua",
          title: "Your local videos, together",
          subtitle: "Play files from your PC with everyone at once."
        },
        {
          id: "stremio-connect",
          plugin: "CinemaCord",
          accent: "purple",
          title: "Direct Stremio connection",
          subtitle: "Your catalog and subtitles inside the call."
        }
      ]
    },
    videoModal: {
      closeLabel: "Close preview",
      pendingTitle: "Video preview coming soon",
      pendingSub: "Silent player ready for when the recording is added."
    },
    linuxModal: {
      title: "Install on Linux",
      desc: "Paste this command in your terminal for all distributions:",
      cmd: "curl -fsSL https://mvp-savyn.github.io/SuperCord/install.sh | bash",
      copyLabel: "Copy Linux install command",
      copiedTip: "Copied",
      copyFailTip: "Copy failed",
      debLabel: "SuperCord-Linux.deb",
      rpmLabel: "SuperCord-Linux.rpm",
      closeLabel: "Close Linux window"
    },
    donateModal: {
      title: "Care to toss a coin?",
      desc: "SuperCord was built to break every paywall in Discord and turn it into the perfect place to watch movies with your friends. It's designed so everyone can enjoy the best experience without paying... but if you toss a coin my way, I'll know it's truly been useful and I'll keep building!🫧",
      kofiLabel: "Buy me a coffee (Ko-fi)",
      kofiUrl: "https://ko-fi.com/t0xic4rea",
      paypalLabel: "Donate with PayPal",
      paypalUrl: "https://paypal.me/T0xicArea",
      closeLabel: "Close donations window"
    },
    scene3: {
      brandTitle: "SuperCord",
      tagline: "The upgrades Discord needs to be perfect.",
      backToFeatures: "Features",
      donateBtn: "Support",
      downloadWindows: "Download for Windows (.exe)",
      downloadMac: "Download for macOS (.pkg)",
      downloadLinux: "Install on Linux",
      shortWindows: "Windows (.exe)",
      shortMac: "macOS (.pkg)",
      shortLinux: "Linux",
      catalogTitle: "Plugin catalog",
      mobileCatalogBtn: "View plugin catalog",
      closeCatalogLabel: "Close catalog",
      repoAria: "SuperCord repository on GitHub",
      catalogLabel: "Official plugins · Auto-updated from GitHub",
      catalogLoading: "Loading official plugins from GitHub…",
      catalogEmpty: "Could not load the GitHub catalog right now.",
      authorName: "Savyn",
      authorHandle: "@MVP-Savyn",
      authorManifesto:
        "I created SuperCord to unlock Discord's main limits, turning it into what it should have been from the start. Everything works for free and without abusing Discord's APIs.",
      creditsLead: "Built on open technology",
      legalNotice:
        "SuperCord is an independent, free project not affiliated with or endorsed by Discord Inc., Vencord, or Equicord. Donations are voluntary to support development.",
      credits: [
        { name: "Vencord", url: "https://vencord.dev/" },
        { name: "Equicord", url: "https://equicord.org/" },
        {
          name: "Cloudflare Tunnels",
          url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/"
        },
        { name: "Rust / str0m", url: "https://github.com/algesten/str0m" },
        { name: "Stremio / OpenSubtitles", url: "https://www.stremio.com/" }
      ]
    }
  },
  pt: {
    langCode: "PT",
    langLabel: "Português",
    langSwitcherAria: "Mudar idioma",
    meta: {
      title: "SuperCord — As melhorias que o Discord precisa para ser perfeito",
      description:
        "Desbloqueie os limites do Discord grátis e sem abusar das APIs: envios sem limite, ecrã 4K 120 FPS por GPU, Watch Together sem anúncios, vídeos locais e Stremio em chamada."
    },
    scene1: {
      creatorLabel: "criador:",
      fromPrefix: "De...",
      authorSuffix: "avyn",
      brandSuffix: "uperCord",
      ctaFeatures: "Ver características principais",
      skipToDownload: "Ir para download",
      replayLabel: "Repetir intro",
      phaseNotice: "Fase 1 pronta — os 5 cartões animados chegam na Fase 2"
    },
    scene2: {
      viewBtn: "Ver",
      backBtn: "Voltar",
      nextBtn: "Ir para SuperCord",
      cards: [
        {
          id: "unlimited-files",
          plugin: "DiscordP2P",
          accent: "aqua",
          title: "Envios sem limite de tamanho",
          subtitle: null
        },
        {
          id: "screenshare-4k",
          plugin: "ScreenShare Enhanced",
          accent: "aqua",
          title: "Ecrã a 4K 120 FPS e consumo mínimo",
          subtitle: null
        },
        {
          id: "watch-together",
          plugin: "CinemaCord",
          accent: "aqua",
          title: "Watch Together real e sem anúncios",
          subtitle: null
        },
        {
          id: "local-cinema",
          plugin: "CinemaCord",
          accent: "aqua",
          title: "Os teus vídeos locais, em grupo",
          subtitle: "Reproduz ficheiros do teu PC com todos ao mesmo tempo."
        },
        {
          id: "stremio-connect",
          plugin: "CinemaCord",
          accent: "purple",
          title: "Ligação direta com Stremio",
          subtitle: "O teu catálogo e legendas dentro da chamada."
        }
      ]
    },
    videoModal: {
      closeLabel: "Fechar pré-visualização",
      pendingTitle: "Pré-visualização em vídeo em breve",
      pendingSub: "Leitor silencioso preparado para quando a gravação for adicionada."
    },
    linuxModal: {
      title: "Instalar no Linux",
      desc: "Cole este comando no terminal para todas as distribuições:",
      cmd: "curl -fsSL https://mvp-savyn.github.io/SuperCord/install.sh | bash",
      copyLabel: "Copiar comando de instalação para Linux",
      copiedTip: "Copiado",
      copyFailTip: "Erro ao copiar",
      debLabel: "SuperCord-Linux.deb",
      rpmLabel: "SuperCord-Linux.rpm",
      closeLabel: "Fechar janela do Linux"
    },
    donateModal: {
      title: "Atiras uma moedinha?",
      desc: "O SuperCord é uma ideia feita para quebrar todas as barreiras de pagamento do Discord e criar a rede perfeita para ver filmes com os amigos. Foi pensado para que todos possam aproveitar a melhor experiência sem pagar... Mas se me atirares uma moedinha saberei que foi mesmo útil e continuarei a trabalhar nele!🫧",
      kofiLabel: "Paga-me um café (Ko-fi)",
      kofiUrl: "https://ko-fi.com/t0xic4rea",
      paypalLabel: "Doar com PayPal",
      paypalUrl: "https://paypal.me/T0xicArea",
      closeLabel: "Fechar janela de doações"
    },
    scene3: {
      brandTitle: "SuperCord",
      tagline: "As melhorias que o Discord precisa para ser perfeito.",
      backToFeatures: "Características",
      donateBtn: "Apoiar",
      downloadWindows: "Transferir para Windows (.exe)",
      downloadMac: "Transferir para macOS (.pkg)",
      downloadLinux: "Instalar no Linux",
      shortWindows: "Windows (.exe)",
      shortMac: "macOS (.pkg)",
      shortLinux: "Linux",
      catalogTitle: "Catálogo de plugins",
      mobileCatalogBtn: "Ver catálogo de plugins",
      closeCatalogLabel: "Fechar catálogo",
      repoAria: "Repositório do SuperCord no GitHub",
      catalogLabel: "Plugins oficiais · Atualizado automaticamente do GitHub",
      catalogLoading: "A carregar plugins oficiais do GitHub…",
      catalogEmpty: "Não foi possível carregar o catálogo do GitHub neste momento.",
      authorName: "Savyn",
      authorHandle: "@MVP-Savyn",
      authorManifesto:
        "Criei o SuperCord para desbloquear os principais limites do Discord, transformando-o no que deveria ser desde o início. Tudo funciona gratuitamente e sem abusar das APIs do Discord.",
      creditsLead: "Construído sobre tecnologia aberta",
      legalNotice:
        "O SuperCord é um projeto independente e gratuito, sem afiliação nem apoio da Discord Inc., Vencord ou Equicord. As doações são voluntárias para apoiar o desenvolvimento.",
      credits: [
        { name: "Vencord", url: "https://vencord.dev/" },
        { name: "Equicord", url: "https://equicord.org/" },
        {
          name: "Cloudflare Tunnels",
          url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/"
        },
        { name: "Rust / str0m", url: "https://github.com/algesten/str0m" },
        { name: "Stremio / OpenSubtitles", url: "https://www.stremio.com/" }
      ]
    }
  },
  fr: {
    langCode: "FR",
    langLabel: "Français",
    langSwitcherAria: "Changer de langue",
    meta: {
      title: "SuperCord — Les améliorations qu'il manquait à Discord",
      description:
        "Débloquez les limites de Discord gratuitement et sans abuser de ses API : envois illimités, partage d'écran 4K 120 FPS par GPU, Watch Together sans pub, vidéos locales et Stremio en appel."
    },
    scene1: {
      creatorLabel: "créateur :",
      fromPrefix: "Par...",
      authorSuffix: "avyn",
      brandSuffix: "uperCord",
      ctaFeatures: "Voir les fonctionnalités principales",
      skipToDownload: "Télécharger",
      replayLabel: "Rejouer l'intro",
      phaseNotice: "Phase 1 prête — les 5 cartes animées arrivent en Phase 2"
    },
    scene2: {
      viewBtn: "Voir",
      backBtn: "Retour",
      nextBtn: "Aller à SuperCord",
      cards: [
        {
          id: "unlimited-files",
          plugin: "DiscordP2P",
          accent: "aqua",
          title: "Envois sans limite de taille",
          subtitle: null
        },
        {
          id: "screenshare-4k",
          plugin: "ScreenShare Enhanced",
          accent: "aqua",
          title: "Écran 4K 120 FPS et consommation minimale",
          subtitle: null
        },
        {
          id: "watch-together",
          plugin: "CinemaCord",
          accent: "aqua",
          title: "Vrai Watch Together sans publicité",
          subtitle: null
        },
        {
          id: "local-cinema",
          plugin: "CinemaCord",
          accent: "aqua",
          title: "Vos vidéos locales, en groupe",
          subtitle: "Lisez les fichiers de votre PC avec tout le monde en même temps."
        },
        {
          id: "stremio-connect",
          plugin: "CinemaCord",
          accent: "purple",
          title: "Connexion directe à Stremio",
          subtitle: "Votre catalogue et sous-titres dans l'appel."
        }
      ]
    },
    videoModal: {
      closeLabel: "Fermer l'aperçu",
      pendingTitle: "Aperçu vidéo bientôt disponible",
      pendingSub: "Lecteur silencieux prêt dès que la vidéo sera ajoutée."
    },
    linuxModal: {
      title: "Installer sur Linux",
      desc: "Collez cette commande dans votre terminal pour toutes les distributions :",
      cmd: "curl -fsSL https://mvp-savyn.github.io/SuperCord/install.sh | bash",
      copyLabel: "Copier la commande d'installation Linux",
      copiedTip: "Copié",
      copyFailTip: "Échec de la copie",
      debLabel: "SuperCord-Linux.deb",
      rpmLabel: "SuperCord-Linux.rpm",
      closeLabel: "Fermer la fenêtre Linux"
    },
    donateModal: {
      title: "Une petite pièce ?",
      desc: "SuperCord est né pour briser toutes les barrières payantes de Discord et en faire le lieu idéal pour regarder des films entre amis. Il est pensé pour que tout le monde profite de la meilleure expérience sans payer... Mais si tu me lances une petite pièce, je saurai que ça t'a vraiment été utile et je continuerai !🫧",
      kofiLabel: "Offre-moi un café (Ko-fi)",
      kofiUrl: "https://ko-fi.com/t0xic4rea",
      paypalLabel: "Donner via PayPal",
      paypalUrl: "https://paypal.me/T0xicArea",
      closeLabel: "Fermer la fenêtre de dons"
    },
    scene3: {
      brandTitle: "SuperCord",
      tagline: "Les améliorations qu'il manquait à Discord.",
      backToFeatures: "Fonctionnalités",
      donateBtn: "Soutenir",
      downloadWindows: "Télécharger pour Windows (.exe)",
      downloadMac: "Télécharger pour macOS (.pkg)",
      downloadLinux: "Installer sur Linux",
      shortWindows: "Windows (.exe)",
      shortMac: "macOS (.pkg)",
      shortLinux: "Linux",
      catalogTitle: "Catalogue de plugins",
      mobileCatalogBtn: "Voir le catalogue de plugins",
      closeCatalogLabel: "Fermer le catalogue",
      repoAria: "Dépôt SuperCord sur GitHub",
      catalogLabel: "Plugins officiels · Mis à jour depuis GitHub",
      catalogLoading: "Chargement des plugins officiels depuis GitHub…",
      catalogEmpty: "Impossible de charger le catalogue GitHub pour le moment.",
      authorName: "Savyn",
      authorHandle: "@MVP-Savyn",
      authorManifesto:
        "J'ai créé SuperCord pour débloquer les principales limites de Discord et en faire ce qu'il aurait dû être dès le début. Tout fonctionne gratuitement et sans abuser des API de Discord.",
      creditsLead: "Construit sur des technologies ouvertes",
      legalNotice:
        "SuperCord est un projet indépendant et gratuit, sans affiliation ni soutien de Discord Inc., Vencord ou Equicord. Les dons sont volontaires pour soutenir le développement.",
      credits: [
        { name: "Vencord", url: "https://vencord.dev/" },
        { name: "Equicord", url: "https://equicord.org/" },
        {
          name: "Cloudflare Tunnels",
          url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/"
        },
        { name: "Rust / str0m", url: "https://github.com/algesten/str0m" },
        { name: "Stremio / OpenSubtitles", url: "https://www.stremio.com/" }
      ]
    }
  }
};

function matchSupportedLang(candidate) {
  if (typeof candidate !== "string" || !candidate.trim()) return null;
  const norm = candidate.trim().toLowerCase();
  if (AVAILABLE_LANGS.includes(norm) && I18N[norm]) return norm;
  const base = norm.split("-")[0];
  if (AVAILABLE_LANGS.includes(base) && I18N[base]) return base;
  return null;
}

export function getActiveLang() {
  try {
    const saved = matchSupportedLang(window.localStorage.getItem(LANG_STORAGE_KEY));
    if (saved) {
      ACTIVE_LANG = saved;
      return saved;
    }
  } catch {}
  const prefs =
    Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
  for (const pref of prefs) {
    const matched = matchSupportedLang(pref);
    if (matched) {
      ACTIVE_LANG = matched;
      return matched;
    }
  }
  ACTIVE_LANG = "es";
  return "es";
}

export function setActiveLang(lang) {
  const matched = matchSupportedLang(lang);
  if (!matched) return ACTIVE_LANG;
  ACTIVE_LANG = matched;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, matched);
  } catch {}
  if (document?.documentElement) {
    document.documentElement.lang = matched;
  }
  window.dispatchEvent(new CustomEvent("supercord:lang-change", { detail: { lang: matched } }));
  return matched;
}

export function t(lang = getActiveLang()) {
  return I18N[lang] || I18N.es;
}
