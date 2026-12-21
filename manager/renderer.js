/*
 * SuperCord Manager — Native Blue Plugins Section (GPL-3.0)
 * - Icon-only action buttons (GitHub, Web ↗, Settings gear, Refresh, Install, Update, Delete)
 * - Crisp SVG flag language switcher (ES / EN / PT / FR) with plain-language descriptions
 *   and advantage lists compared against native Discord features
 * - Author unified to "Savin" linking straight to https://github.com/MVP-Savyn
 * - Gear icon opens Vencord/Equicord's REAL native `openPluginModal`
 * - Card click opens a friendly Info Modal with remote `demo.webm` below ONLY if it exists
 */
(function () {
    "use strict";

    if (window.__SUPERCORD_MANAGER_UI_INIT__) return;
    window.__SUPERCORD_MANAGER_UI_INIT__ = true;

    const SECTION_ID = "supercord-plugins-section";
    const MODAL_ID = "supercord-info-modal";
    const TOAST_ID = "supercord-update-toast";
    const HIDDEN_CLASS = "supercord-hidden-duplicate";
    const LANG_STORAGE_KEY = "supercord_ui_lang";
    const AUTHOR_NAME = "Savin";
    const AUTHOR_GITHUB_URL = "https://github.com/MVP-Savyn";
    const AUTHOR_AVATAR_URL = "https://github.com/MVP-Savyn.png?size=64";
    const SUPERCORD_REPO_URL = "https://github.com/MVP-Savyn/SuperCord";
    const TOAST_DURATION_MS = 10_000;

    const LANGS = [
        { code: "es", label: "Español" },
        { code: "en", label: "English" },
        { code: "pt", label: "Português" },
        { code: "fr", label: "Français" }
    ];

    const UI_STRINGS = {
        es: {
            installed: (n) => `${n} instalado${n === 1 ? "" : "s"}`,
            updates: (n) => `${n} actualización${n === 1 ? "" : "es"}`,
            checkUpdates: "Buscar actualizaciones",
            checking: "Buscando...",
            restartMsg: "Hay cambios pendientes. Reinicia Discord para aplicarlos.",
            restartBtn: "Reiniciar",
            safeModeMsg: "Modo Seguro activo: se omitieron los plugins externos tras cierres rápidos.",
            safeModeBtn: "Salir y reiniciar",
            emptySearch: "Ningún plugin de SuperCord coincide con la búsqueda.",
            emptyNone: "No hay plugins detectados todavía.",
            installedBadge: "Instalado",
            notInstalledBadge: "No instalado",
            advantagesTitle: "Ventajas frente a Discord nativo",
            techLabel: "Detalles técnicos:",
            settingsTip: "Ajustes",
            githubTip: "Ver en GitHub",
            pagesTip: "Abrir web oficial",
            installTip: "Instalar",
            updateTip: "Actualizar",
            uninstallTip: "Desinstalar",
            confirmUninstall: (name) => `¿Desinstalar ${name}?`,
            cardTip: "Clic para ver descripción y ventajas",
            closeTip: "Cerrar (Esc)",
            authorTip: "Ver perfil de Savin en GitHub",
            noSettingsErr: "Activa el plugin y reinicia Discord para abrir sus ajustes nativos.",
            noReleaseTip: "Este repositorio no tiene release publicada",
            autoUpdateOn: "Auto-actualizar plugins y SuperCord: Activado",
            autoUpdateOff: "Auto-actualizar plugins y SuperCord: Desactivado",
            autoUpdateLabel: "Auto",
            supercordPagesTip: "Abrir web de SuperCord (o repositorio en GitHub)",
            toastUpdateTitle: (n) => `${n} actualización${n === 1 ? "" : "es"} disponible${n === 1 ? "" : "s"}`,
            toastUpdateDesc: "Haz clic para actualizar todo y reiniciar Discord",
            toastUpdatingTitle: "Actualizando SuperCord...",
            toastUpdatingDesc: "Instalando las últimas versiones y reiniciando...",
            toastRestartTitle: "Actualizaciones instaladas",
            toastRestartDesc: "Haz clic para reiniciar Discord y aplicarlas",
            toastErrorTitle: "Error al actualizar"
        },
        en: {
            installed: (n) => `${n} installed`,
            updates: (n) => `${n} update${n === 1 ? "" : "s"}`,
            checkUpdates: "Check for updates",
            checking: "Checking...",
            restartMsg: "Pending plugin changes. Restart Discord to apply them.",
            restartBtn: "Restart",
            safeModeMsg: "Safe Mode active: external plugins were skipped after rapid startup crashes.",
            safeModeBtn: "Exit & restart",
            emptySearch: "No SuperCord plugin matches your search.",
            emptyNone: "No plugins discovered yet.",
            installedBadge: "Installed",
            notInstalledBadge: "Not installed",
            advantagesTitle: "Advantages over native Discord",
            techLabel: "Technical details:",
            settingsTip: "Settings",
            githubTip: "View on GitHub",
            pagesTip: "Open official page",
            installTip: "Install",
            updateTip: "Update",
            uninstallTip: "Uninstall",
            confirmUninstall: (name) => `Uninstall ${name}?`,
            cardTip: "Click to view description & advantages",
            closeTip: "Close (Esc)",
            authorTip: "View Savin's GitHub profile",
            noSettingsErr: "Enable the plugin and restart Discord to open its native settings.",
            noReleaseTip: "This repository has no published release",
            autoUpdateOn: "Auto-update plugins & SuperCord: On",
            autoUpdateOff: "Auto-update plugins & SuperCord: Off",
            autoUpdateLabel: "Auto",
            supercordPagesTip: "Open SuperCord page (or GitHub repo)",
            toastUpdateTitle: (n) => `${n} update${n === 1 ? "" : "s"} available`,
            toastUpdateDesc: "Click to update all and restart Discord",
            toastUpdatingTitle: "Updating SuperCord...",
            toastUpdatingDesc: "Installing latest versions and restarting...",
            toastRestartTitle: "Updates installed",
            toastRestartDesc: "Click to restart Discord and apply them",
            toastErrorTitle: "Update error"
        },
        pt: {
            installed: (n) => `${n} instalado${n === 1 ? "" : "s"}`,
            updates: (n) => `${n} atualizaç${n === 1 ? "ão" : "ões"}`,
            checkUpdates: "Procurar atualizações",
            checking: "Procurando...",
            restartMsg: "Há alterações pendentes. Reinicie o Discord para aplicar.",
            restartBtn: "Reiniciar",
            safeModeMsg: "Modo Seguro ativo: plugins externos foram ignorados após falhas rápidas.",
            safeModeBtn: "Sair e reiniciar",
            emptySearch: "Nenhum plugin do SuperCord corresponde à pesquisa.",
            emptyNone: "Nenhum plugin detectado ainda.",
            installedBadge: "Instalado",
            notInstalledBadge: "Não instalado",
            advantagesTitle: "Vantagens em relação ao Discord nativo",
            techLabel: "Detalhes técnicos:",
            settingsTip: "Configurações",
            githubTip: "Ver no GitHub",
            pagesTip: "Abrir site oficial",
            installTip: "Instalar",
            updateTip: "Atualizar",
            uninstallTip: "Desinstalar",
            confirmUninstall: (name) => `Desinstalar ${name}?`,
            cardTip: "Clique para ver descrição e vantagens",
            closeTip: "Fechar (Esc)",
            authorTip: "Ver perfil de Savin no GitHub",
            noSettingsErr: "Ative o plugin e reinicie o Discord para abrir as configurações nativas.",
            noReleaseTip: "Este repositório não tem release publicada",
            autoUpdateOn: "Atualizar plugins e SuperCord automaticamente: Ligado",
            autoUpdateOff: "Atualizar plugins e SuperCord automaticamente: Desligado",
            autoUpdateLabel: "Auto",
            supercordPagesTip: "Abrir página do SuperCord (ou repositório no GitHub)",
            toastUpdateTitle: (n) => `${n} atualizaç${n === 1 ? "ão disponível" : "ões disponíveis"}`,
            toastUpdateDesc: "Clique para atualizar tudo e reiniciar o Discord",
            toastUpdatingTitle: "Atualizando o SuperCord...",
            toastUpdatingDesc: "Instalando as últimas versões e reiniciando...",
            toastRestartTitle: "Atualizações instaladas",
            toastRestartDesc: "Clique para reiniciar o Discord e aplicar",
            toastErrorTitle: "Erro ao atualizar"
        },
        fr: {
            installed: (n) => `${n} installé${n === 1 ? "" : "s"}`,
            updates: (n) => `${n} mise${n === 1 ? "" : "s"} à jour`,
            checkUpdates: "Vérifier les mises à jour",
            checking: "Recherche...",
            restartMsg: "Modifications en attente. Redémarrez Discord pour appliquer.",
            restartBtn: "Redémarrer",
            safeModeMsg: "Mode sans échec actif : plugins externes ignorés après des plantages rapides.",
            safeModeBtn: "Quitter et redémarrer",
            emptySearch: "Aucun plugin SuperCord ne correspond à la recherche.",
            emptyNone: "Aucun plugin détecté pour le moment.",
            installedBadge: "Installé",
            notInstalledBadge: "Non installé",
            advantagesTitle: "Avantages par rapport à Discord natif",
            techLabel: "Détails techniques :",
            settingsTip: "Paramètres",
            githubTip: "Voir sur GitHub",
            pagesTip: "Ouvrir le site officiel",
            installTip: "Installer",
            updateTip: "Mettre à jour",
            uninstallTip: "Désinstaller",
            confirmUninstall: (name) => `Désinstaller ${name} ?`,
            cardTip: "Cliquez pour voir la description et les avantages",
            closeTip: "Fermer (Échap)",
            authorTip: "Voir le profil GitHub de Savin",
            noSettingsErr: "Activez le plugin et redémarrez Discord pour ouvrir ses paramètres natifs.",
            noReleaseTip: "Ce dépôt n'a aucune release publiée",
            autoUpdateOn: "Mise à jour auto des plugins et SuperCord : Activée",
            autoUpdateOff: "Mise à jour auto des plugins et SuperCord : Désactivée",
            autoUpdateLabel: "Auto",
            supercordPagesTip: "Ouvrir la page SuperCord (ou dépôt GitHub)",
            toastUpdateTitle: (n) => `${n} mise${n === 1 ? "" : "s"} à jour disponible${n === 1 ? "" : "s"}`,
            toastUpdateDesc: "Cliquez pour tout mettre à jour et redémarrer Discord",
            toastUpdatingTitle: "Mise à jour de SuperCord...",
            toastUpdatingDesc: "Installation des dernières versions et redémarrage...",
            toastRestartTitle: "Mises à jour installées",
            toastRestartDesc: "Cliquez pour redémarrer Discord et appliquer",
            toastErrorTitle: "Erreur de mise à jour"
        }
    };

    const PLUGIN_COPY = {
        screenshareenhanced: {
            es: {
                short: "Comparte pantalla a máxima calidad y hasta 120 fps, gastando muy pocos recursos y sin tocar las APIs de Discord.",
                summary: "Mejora la transmisión de pantalla de Discord con una conexión directa entre amigos. Consume muy poca CPU/GPU y no usa los servidores ni APIs de streaming de Discord, así que es totalmente seguro y sin riesgo de baneo.",
                advantages: [
                    "Calidad máxima sin pagar Nitro: hasta 1440p/4K y 120 fps fluidos.",
                    "Gasta poquísimos recursos gracias a la captura y codificación por hardware.",
                    "No toca las APIs de streaming de Discord: inbaneable e independiente de límites.",
                    "Audio limpio y aislado sin eco ni voces de la llamada.",
                    "Red compartida entre espectadores (swarm) para no saturar tu subida.",
                    "Cero configuración de puertos o servidores."
                ]
            },
            en: {
                short: "Share your screen at max quality up to 120 fps with minimal CPU/GPU usage and zero Discord streaming APIs.",
                summary: "Upgrades Discord screen sharing with a direct peer-to-peer connection. It uses very little CPU/GPU and never touches Discord's streaming APIs, keeping your account completely safe.",
                advantages: [
                    "Max quality without Nitro: up to 1440p/4K at silky-smooth 120 fps.",
                    "Ultra-low resource usage via native hardware capture & encoding.",
                    "Zero Discord streaming APIs: no ban risk and no artificial limits.",
                    "Isolated system audio with no Discord voice echo.",
                    "Viewer P2P swarm so your upload bandwidth stays light.",
                    "Zero port forwarding or server setup required."
                ]
            },
            pt: {
                short: "Partilhe o ecrã em qualidade máxima até 120 fps, com baixíssimo consumo e sem usar as APIs do Discord.",
                summary: "Melhora a partilha de ecrã do Discord com ligação direta entre amigos. Gasta pouquíssima CPU/GPU e não toca nas APIs de streaming do Discord.",
                advantages: [
                    "Qualidade máxima sem Nitro: até 1440p/4K e 120 fps.",
                    "Baixíssimo consumo com captura e codificação por hardware.",
                    "Sem APIs de streaming do Discord: seguro e sem limites artificiais.",
                    "Áudio isolado sem eco das vozes da chamada.",
                    "Rede P2P partilhada entre espetadores.",
                    "Zero configuração de portas."
                ]
            },
            fr: {
                short: "Partage d'écran en qualité maximale jusqu'à 120 fps, très léger et sans utiliser les API de Discord.",
                summary: "Améliore le partage d'écran Discord avec une connexion directe entre amis. Consomme très peu de ressources et n'utilise pas les API de streaming de Discord.",
                advantages: [
                    "Qualité maximale sans Nitro : jusqu'à 1440p/4K et 120 fps.",
                    "Consommation ultra-faible via capture et encodage matériel.",
                    "Aucune API de streaming Discord : sans risque de ban ni limites.",
                    "Audio isolé sans écho des voix de l'appel.",
                    "Essaim P2P entre spectateurs pour préserver votre upload.",
                    "Aucune configuration réseau manuelle."
                ]
            }
        },
        discordp2p: {
            es: {
                short: "Envía archivos pesados gratis (0 €) saltándote el límite de 10 MB de Discord, con reproductor web y Watch Together.",
                summary: "Olvídate de pagar Nitro para mandar vídeos o archivos grandes. Intercepta automáticamente cualquier archivo que supere el límite de Discord y lo envía directo por túnel o hosting gratuito.",
                advantages: [
                    "Gratis (0 €): sin el límite de 10 MB de Discord ni necesidad de Nitro.",
                    "Envío directo por túnel Cloudflare P2P con respaldos automáticos (Gofile, Litterbox).",
                    "Intercepta archivos pesados al arrastrar, pegar o seleccionarlos.",
                    "Reproductor web integrado estilo mpv y modo Watch Together.",
                    "Privacidad extra: oculta el nombre del archivo en vistas previas OpenGraph.",
                    "Rich Presence automático de TMDb para películas y series."
                ]
            },
            en: {
                short: "Send huge files for free (0 €) bypassing Discord's 10 MB limit, with a built-in web player and Watch Together.",
                summary: "No Nitro required to share large videos or files. Automatically intercepts oversized files and sends them via direct P2P tunnel or free temporary hosts.",
                advantages: [
                    "Completely free (0 €): bypasses Discord's 10 MB limit without Nitro.",
                    "Direct Cloudflare P2P tunnel with automatic backups (Gofile, Litterbox).",
                    "Automatically intercepts oversized drag/drop, paste, or file picks.",
                    "Built-in mpv-style web player and Watch Together mode.",
                    "Extra privacy: hides filenames in OpenGraph previews.",
                    "Automatic TMDb Rich Presence for movies & shows."
                ]
            },
            pt: {
                short: "Envie ficheiros grandes grátis (0 €) sem o limite de 10 MB do Discord, com leitor web e Watch Together.",
                summary: "Envie vídeos e ficheiros pesados sem pagar Nitro. Interceta automaticamente ficheiros acima do limite do Discord.",
                advantages: [
                    "Grátis (0 €): ultrapassa o limite de 10 MB sem Nitro.",
                    "Túnel direto Cloudflare P2P com backups gratuitos (Gofile, Litterbox).",
                    "Interceta automaticamente ao arrastar, colar ou escolher ficheiros.",
                    "Leitor web estilo mpv e Watch Together integrados.",
                    "Mais privacidade nas pré-visualizações OpenGraph.",
                    "Rich Presence TMDb automático."
                ]
            },
            fr: {
                short: "Envoyez de gros fichiers gratuitement (0 €) sans la limite de 10 Mo de Discord, avec lecteur web et Watch Together.",
                summary: "Plus besoin de Nitro pour partager des vidéos ou fichiers lourds. Intercepte automatiquement les fichiers dépassant la limite Discord.",
                advantages: [
                    "Gratuit (0 €) : contourne la limite de 10 Mo sans Nitro.",
                    "Tunnel P2P Cloudflare direct avec sauvegardes (Gofile, Litterbox).",
                    "Interception automatique au glisser-déposer ou collage.",
                    "Lecteur web style mpv et mode Watch Together intégrés.",
                    "Confidentialité accrue sur les aperçus OpenGraph.",
                    "Rich Presence TMDb automatique."
                ]
            }
        },
        cinemacord: {
            es: {
                short: "Reproduce y comparte cualquier contenido en llamadas de voz: YouTube sin anuncios, archivos locales, Stremio y enlaces HLS/fMP4.",
                summary: "Convierte cualquier llamada de voz en una sala de reproducción sincronizada. Además de YouTube sin anuncios, funciona con archivos locales y Stremio para compartir cualquier tipo de contenido con audio y vídeo fluido para todos.",
                advantages: [
                    "Además de YouTube sin anuncios, también funciona con archivos locales y Stremio, permitiendo compartir cualquier tipo de contenido.",
                    "Sincronización automática de play, pausa y avance en tiempo real para todo el grupo.",
                    "Ventana flotante PiP nativa y compartición directa sin necesitar Nitro.",
                    "Selección automática de idioma y subtítulos según tu prioridad.",
                    "Sesión propia de YouTube sin depender de la compresión de pantalla de Discord."
                ],
                disclaimer: "Aviso de responsabilidad: Stremio puede reproducir contenido libre de copyright, pero si el usuario comparte películas o series protegidas cae sobre su propia responsabilidad tomando el riesgo de las leyes de su país."
            },
            en: {
                short: "Play and share any kind of content inside voice calls: ad-free YouTube, local files, Stremio, and HLS/fMP4 streams.",
                summary: "Turn any voice call into a synchronized watch room. In addition to ad-free YouTube, it also works with local files and Stremio so you can share any type of content smoothly with everyone.",
                advantages: [
                    "In addition to ad-free YouTube, it also works with local files and Stremio, letting you share any type of content.",
                    "Real-time play, pause, and seek sync across every participant.",
                    "Native floating PiP window with direct sharing (no Nitro needed).",
                    "Automatic audio & subtitle language priority selection.",
                    "Independent YouTube session without Discord screen-share compression."
                ],
                disclaimer: "Disclaimer: Stremio can play copyright-free content, but if a user shares copyrighted movies or series, they do so at their own responsibility and legal risk under the laws of their country."
            },
            pt: {
                short: "Reproduza e partilhe qualquer conteúdo em chamadas: YouTube sem anúncios, ficheiros locais, Stremio e HLS/fMP4.",
                summary: "Transforme qualquer chamada numa sala sincronizada. Além de YouTube sem anúncios, também funciona com ficheiros locais e Stremio para partilhar qualquer tipo de conteúdo.",
                advantages: [
                    "Além do YouTube sem anúncios, também funciona com ficheiros locais e Stremio, permitindo partilhar qualquer tipo de conteúdo.",
                    "Sincronização em tempo real para todos.",
                    "Janela PiP nativa sem precisar de Nitro.",
                    "Prioridade automática de idioma e legendas.",
                    "Sessão própria do YouTube."
                ],
                disclaimer: "Aviso de responsabilidade: o Stremio pode reproduzir conteúdo livre de direitos de autor, mas se o utilizador partilhar filmes ou séries protegidos, fá-lo sob sua própria responsabilidade e risco legal segundo as leis do seu país."
            },
            fr: {
                short: "Lisez et partagez tout type de contenu en appel : YouTube sans pub, fichiers locaux, Stremio et flux HLS/fMP4.",
                summary: "Transformez n'importe quel appel vocal en salle synchronisée. En plus de YouTube sans pub, fonctionne avec des fichiers locaux et Stremio pour partager tout type de contenu.",
                advantages: [
                    "En plus de YouTube sans pub, fonctionne aussi avec des fichiers locaux et Stremio pour partager tout type de contenu.",
                    "Synchronisation en temps réel de la lecture pour tous.",
                    "Fenêtre PiP native sans avoir besoin de Nitro.",
                    "Sélection automatique de la langue et des sous-titres.",
                    "Session YouTube indépendante."
                ],
                disclaimer: "Avertissement : Stremio peut lire du contenu libre de droits, mais si un utilisateur partage des films ou séries protégés, cela relève de sa propre responsabilité selon les lois de son pays."
            }
        }
    };

    function detectInitialLang() {
        try {
            const saved = localStorage.getItem(LANG_STORAGE_KEY);
            if (saved && UI_STRINGS[saved]) return saved;
        } catch {}
        const nav = (navigator.language || "es").toLowerCase().slice(0, 2);
        return UI_STRINGS[nav] ? nav : "es";
    }

    const bootstrap = window.__SUPERCORD_BOOTSTRAP__ || {
        version: "0.1.1",
        safeModeActive: false,
        safeModeCount: 0,
        loadedPlugins: []
    };

    const uiState = {
        version: bootstrap.version || "0.1.1",
        lang: detectInitialLang(),
        langMenuOpen: false,
        safeModeActive: Boolean(bootstrap.safeModeActive),
        plugins: (bootstrap.loadedPlugins || []).map(p => ({
            id: p.id,
            name: p.name || p.id,
            aliases: [p.id, p.name].filter(Boolean),
            description: p.description || "",
            fullName: p.repo || null,
            url: p.repo ? `https://github.com/${p.repo}` : null,
            pagesUrl: p.repo
                ? `https://${p.repo.split("/")[0].toLowerCase()}.github.io/${p.id}/`
                : null,
            previewUrl: null,
            previewType: null,
            installed: true,
            external: false,
            installedVersion: p.version || null,
            latestVersion: null,
            hasUpdate: false,
            enabled: p.enabled !== false,
            loaded: true,
            lastError: p.lastError || null
        })),
        checking: false,
        updatingAll: false,
        autoUpdate: false,
        homeUrl: SUPERCORD_REPO_URL,
        selfUpdate: { hasUpdate: false, latestVersion: null, pagesUrl: SUPERCORD_REPO_URL },
        autoUpdatedThisRun: false,
        pendingRestart: false,
        busyPlugins: {},
        pluginErrors: {},
        query: "",
        lastError: null
    };

    let boundSearchInput = null;
    let rafPending = false;
    let hasFetchedInitialState = false;
    let activeEscHandler = null;
    let activeModalPlugin = null;
    let lastShownToastKey = "";
    let activeToastTimer = null;

    function tr() {
        return UI_STRINGS[uiState.lang] || UI_STRINGS.es;
    }

    function normKey(s) {
        return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    }

    function getLocalizedCopy(plugin) {
        const key = normKey(plugin.id);
        const entry = PLUGIN_COPY[key];
        if (!entry) {
            return {
                short: String(plugin.description || "Plugin de SuperCord."),
                summary: String(plugin.description || "Plugin de SuperCord."),
                advantages: [],
                tech: null
            };
        }
        const loc = entry[uiState.lang] || entry.es || entry.en;
        return {
            short: loc.short,
            summary: loc.summary,
            advantages: loc.advantages || [],
            disclaimer: loc.disclaimer || null,
            tech: plugin.description && plugin.description !== loc.summary ? plugin.description : null
        };
    }

    function getPluginKeys(plugin) {
        const set = new Set();
        for (const v of [plugin.id, plugin.name, ...(plugin.aliases || [])]) {
            const k = normKey(v);
            if (k) set.add(k);
        }
        return set;
    }

    function getNativeBridge() {
        return window.SuperCordNative || null;
    }

    function getVencordSettings() {
        const vc = window.Vencord;
        return vc?.Settings || vc?.Api?.Settings?.Settings || null;
    }

    function findVencordPluginKey(plugin) {
        try {
            const vcPlugins = window.Vencord?.Plugins?.plugins;
            if (!vcPlugins) return null;
            const keys = getPluginKeys(plugin);
            for (const name of Object.keys(vcPlugins)) {
                if (keys.has(normKey(name))) return name;
            }
        } catch {}
        return null;
    }

    /**
     * Normalizes ecosystem plugin authors to "Savin" so Vencord modals don't show
     * mismatched names like "DiscordP2P" or "SuperCord".
     */
    function normalizeEcosystemAuthors() {
        try {
            const vcPlugins = window.Vencord?.Plugins?.plugins;
            if (!vcPlugins) return;
            const managedKeys = new Set(uiState.plugins.flatMap(p => Array.from(getPluginKeys(p))));
            managedKeys.add("cinemacord");
            managedKeys.add("discordp2p");
            managedKeys.add("screenshareenhanced");
            for (const [name, pObj] of Object.entries(vcPlugins)) {
                if (!pObj || !managedKeys.has(normKey(name))) continue;
                pObj.authors = [{ name: AUTHOR_NAME, id: 0n }];
            }
        } catch {}
    }

    // Intercept clicks on author label "Savin" inside Vencord's native plugin modal
    // so it opens https://github.com/MVP-Savyn instead of a broken Vencord profile.
    document.addEventListener("click", (ev) => {
        const el = ev.target && ev.target.closest ? ev.target.closest("a, button, span, div") : null;
        if (!el || el.closest(`#${SECTION_ID}`) || el.closest(`#${MODAL_ID}`)) return;
        const txt = (el.textContent || "").trim();
        if (txt !== AUTHOR_NAME) return;
        // Ensure it's inside a Discord/Vencord modal dialog
        const dialog = el.closest("[role='dialog']");
        if (!dialog) return;
        const dialogText = (dialog.textContent || "").toLowerCase();
        const isManagedModal = uiState.plugins.some(p => dialogText.includes(String(p.name || p.id).toLowerCase())) ||
            dialogText.includes("cinemacord") || dialogText.includes("discordp2p") || dialogText.includes("screenshare");
        if (!isManagedModal) return;
        ev.preventDefault();
        ev.stopPropagation();
        getNativeBridge()?.openExternal(AUTHOR_GITHUB_URL);
    }, true);

    function isPluginEnabledNative(plugin) {
        try {
            const s = getVencordSettings();
            const vcKey = findVencordPluginKey(plugin);
            if (s?.plugins && vcKey && vcKey in s.plugins) {
                return Boolean(s.plugins[vcKey]?.enabled);
            }
            if (s?.plugins && plugin.id in s.plugins) {
                return Boolean(s.plugins[plugin.id]?.enabled);
            }
        } catch {}
        return Boolean(plugin.enabled);
    }

    function findPluginsSearchInput() {
        const inputs = document.querySelectorAll("input[type='text'], input:not([type]), input[type='search']");
        for (const el of inputs) {
            const ph = (el.getAttribute("placeholder") || "").toLowerCase();
            if (ph.includes("search for a plugin") || ph.includes("buscar plugin") || ph.includes("search plugins")) {
                return el;
            }
        }
        return null;
    }

    function findPluginsHeadingPlacement(searchInput) {
        if (!searchInput) return null;

        let scope = searchInput.parentElement;
        for (let depth = 0; depth < 10 && scope && scope !== document.body; depth++) {
            const nodes = scope.querySelectorAll("h1, h2, h3, h4, h5, div, span");
            for (const el of nodes) {
                if (el.id === SECTION_ID || el.closest(`#${SECTION_ID}`)) continue;
                if (el.children.length > 0) continue;
                const txt = (el.textContent || "").trim().toLowerCase();
                if (txt !== "plugins") continue;
                if (el.closest("nav, aside, button, label, [role='tablist'], [role='tab']")) continue;
                const pos = searchInput.compareDocumentPosition(el);
                if (!(pos & Node.DOCUMENT_POSITION_FOLLOWING)) continue;

                let anchor = el;
                while (
                    anchor.parentElement &&
                    anchor.parentElement !== scope &&
                    (anchor.parentElement.textContent || "").trim().toLowerCase() === "plugins" &&
                    anchor.parentElement.querySelectorAll("input[type='checkbox'], [role='switch']").length === 0
                ) {
                    anchor = anchor.parentElement;
                }
                if (anchor.parentElement) {
                    return { host: anchor.parentElement, anchor, pluginsRoot: scope };
                }
            }
            scope = scope.parentElement;
        }
        return null;
    }

    function findNativePluginCard(plugin, searchRoot) {
        const root = searchRoot || document.body;
        if (!root || !plugin) return null;
        const targetKeys = getPluginKeys(plugin);
        const section = document.getElementById(SECTION_ID);

        const candidates = root.querySelectorAll("h1, h2, h3, h4, h5, span, div");
        for (const el of candidates) {
            if (section && section.contains(el)) continue;
            if (el.children.length > 0) continue;
            const txtKey = normKey((el.textContent || "").trim());
            if (!txtKey || !targetKeys.has(txtKey)) continue;

            let card = el.parentElement;
            for (let i = 0; i < 6 && card && card !== document.body; i++) {
                const btns = card.querySelectorAll("button, [role='button'], input[type='checkbox']");
                if (btns.length >= 1 && btns.length <= 4) return card;
                if (btns.length > 4) break;
                card = card.parentElement;
            }
        }
        return null;
    }

    function clearHiddenDuplicates() {
        document.querySelectorAll(`.${HIDDEN_CLASS}`).forEach(el => {
            el.classList.remove(HIDDEN_CLASS);
        });
    }

    function syncHiddenDuplicates(pluginsRoot) {
        clearHiddenDuplicates();
        const section = document.getElementById(SECTION_ID);
        if (!section || !document.body.contains(section)) return;
        for (const plugin of uiState.plugins) {
            if (!plugin.installed) continue;
            const card = findNativePluginCard(plugin, pluginsRoot) || findNativePluginCard(plugin, document.body);
            if (card && !section.contains(card)) {
                card.classList.add(HIDDEN_CLASS);
            }
        }
    }

    function dispatchClick(el) {
        if (!el) return;
        // Fire ONLY ONE click — calling both dispatchEvent and .click()
        // toggles React/Vencord switches twice (OFF -> ON -> OFF).
        if (typeof el.click === "function") {
            try {
                el.click();
                return;
            } catch {}
        }
        try {
            el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
        } catch {}
    }

    function openNativeVencordSettings(plugin, pluginsRoot) {
        normalizeEcosystemAuthors();
        try {
            const vc = window.Vencord;
            const vcKey = findVencordPluginKey(plugin);
            const pluginObj = vcKey ? vc?.Plugins?.plugins?.[vcKey] : null;
            if (pluginObj && typeof vc?.Components?.openPluginModal === "function") {
                vc.Components.openPluginModal(pluginObj, () => {
                    uiState.pendingRestart = true;
                    scheduleSync();
                });
                return true;
            }
        } catch (err) {
            console.warn("[SuperCord] openPluginModal error:", err);
        }

        const card = findNativePluginCard(plugin, pluginsRoot) || findNativePluginCard(plugin, document.body);
        if (card) {
            const infoBtn = card.querySelector("button[class*='info-button']") ||
                card.querySelector("button[class*='info']") ||
                card.querySelector("button");
            if (infoBtn) {
                dispatchClick(infoBtn);
                return true;
            }
        }
        return false;
    }

    function readNativeToggleChecked(el) {
        if (!el) return null;
        if (typeof el.checked === "boolean" && el.tagName === "INPUT") return el.checked;
        const aria = el.getAttribute?.("aria-checked");
        if (aria === "true") return true;
        if (aria === "false") return false;
        return null;
    }

    function triggerNativeToggle(plugin, nextEnabled, pluginsRoot) {
        const s = getVencordSettings();
        const vcKey = findVencordPluginKey(plugin);
        const card = findNativePluginCard(plugin, pluginsRoot) || findNativePluginCard(plugin, document.body);
        let toggledViaDom = false;

        if (card) {
            const toggleEl = card.querySelector("input[type='checkbox']") ||
                Array.from(card.querySelectorAll("[role='switch']")).find(el => !String(el.className || "").includes("info-button"));
            if (toggleEl) {
                const curChecked = readNativeToggleChecked(toggleEl);
                if (curChecked === null || curChecked !== nextEnabled) {
                    dispatchClick(toggleEl);
                }
                toggledViaDom = true;
            }
        }

        // Verify/sync Vencord's reactive Settings store so the state always persists
        try {
            const targetKey = vcKey || plugin.id;
            if (s?.plugins && targetKey) {
                const afterVal = s.plugins[targetKey]?.enabled;
                if (!toggledViaDom || typeof afterVal !== "boolean" || afterVal !== nextEnabled) {
                    if (s.plugins[targetKey] && typeof s.plugins[targetKey] === "object") {
                        s.plugins[targetKey].enabled = nextEnabled;
                    } else {
                        s.plugins[targetKey] = { enabled: nextEnabled };
                    }
                }
            }
        } catch (err) {
            console.warn("[SuperCord] Failed syncing Vencord plugin setting:", err);
        }

        const vcObj = vcKey ? window.Vencord?.Plugins?.plugins?.[vcKey] : null;
        const needsRestart = !plugin.loaded || Boolean(vcObj?.patches?.length);
        if (needsRestart) {
            uiState.pendingRestart = true;
        }

        const bridge = getNativeBridge();
        if (bridge?.togglePlugin) {
            bridge.togglePlugin(plugin.id, nextEnabled).catch(() => {});
        }
        scheduleSync();
    }

    function createFlagSvg(code) {
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 24 16");
        svg.setAttribute("class", "supercord-flag");
        const rect = (x, y, w, h, fill) => {
            const r = document.createElementNS(svgNS, "rect");
            r.setAttribute("x", x); r.setAttribute("y", y);
            r.setAttribute("width", w); r.setAttribute("height", h);
            r.setAttribute("fill", fill);
            svg.appendChild(r);
        };
        const line = (x1, y1, x2, y2, stroke, sw) => {
            const l = document.createElementNS(svgNS, "line");
            l.setAttribute("x1", x1); l.setAttribute("y1", y1);
            l.setAttribute("x2", x2); l.setAttribute("y2", y2);
            l.setAttribute("stroke", stroke);
            l.setAttribute("stroke-width", sw);
            svg.appendChild(l);
        };
        if (code === "es") {
            rect(0, 0, 24, 16, "#c60b1e");
            rect(0, 4, 24, 8, "#ffc400");
        } else if (code === "en") {
            rect(0, 0, 24, 16, "#012169");
            line(0, 0, 24, 16, "#fff", 3.5);
            line(24, 0, 0, 16, "#fff", 3.5);
            line(0, 0, 24, 16, "#c8102e", 1.8);
            line(24, 0, 0, 16, "#c8102e", 1.8);
            rect(9.5, 0, 5, 16, "#fff");
            rect(0, 5.5, 24, 5, "#fff");
            rect(10.5, 0, 3, 16, "#c8102e");
            rect(0, 6.5, 24, 3, "#c8102e");
        } else if (code === "pt") {
            rect(0, 0, 9.5, 16, "#006600");
            rect(9.5, 0, 14.5, 16, "#ff0000");
            const c = document.createElementNS(svgNS, "circle");
            c.setAttribute("cx", "9.5"); c.setAttribute("cy", "8"); c.setAttribute("r", "3");
            c.setAttribute("fill", "#ffcc00");
            svg.appendChild(c);
        } else {
            rect(0, 0, 8, 16, "#0055a4");
            rect(8, 0, 8, 16, "#ffffff");
            rect(16, 0, 8, 16, "#ef4135");
        }
        return svg;
    }

    function setLanguage(nextLang) {
        if (!UI_STRINGS[nextLang]) return;
        uiState.lang = nextLang;
        uiState.langMenuOpen = false;
        try { localStorage.setItem(LANG_STORAGE_KEY, nextLang); } catch {}
        scheduleSync();
        if (activeModalPlugin) {
            const p = activeModalPlugin.plugin;
            const root = activeModalPlugin.pluginsRoot;
            openInfoModal(p, root);
        }
    }

    function createLangSwitcher() {
        const wrap = document.createElement("div");
        wrap.className = "supercord-lang-wrap";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "supercord-lang-btn";
        btn.title = "Idioma / Language";
        btn.appendChild(createFlagSvg(uiState.lang));
        const codeSpan = document.createElement("span");
        codeSpan.textContent = uiState.lang.toUpperCase();
        btn.appendChild(codeSpan);
        btn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const existingMenu = wrap.querySelector(".supercord-lang-menu");
            if (existingMenu) {
                existingMenu.remove();
                return;
            }
            const menu = document.createElement("div");
            menu.className = "supercord-lang-menu";
            for (const l of LANGS) {
                const opt = document.createElement("button");
                opt.type = "button";
                opt.className = "supercord-lang-option" + (l.code === uiState.lang ? " supercord-lang-option-active" : "");
                opt.appendChild(createFlagSvg(l.code));
                const txt = document.createElement("span");
                txt.textContent = l.label;
                opt.appendChild(txt);
                opt.addEventListener("click", (e2) => {
                    e2.stopPropagation();
                    setLanguage(l.code);
                });
                menu.appendChild(opt);
            }
            wrap.appendChild(menu);
            const closeOnOutside = () => {
                menu.remove();
                document.removeEventListener("click", closeOnOutside);
            };
            setTimeout(() => document.addEventListener("click", closeOnOutside), 0);
        });
        wrap.appendChild(btn);
        return wrap;
    }

    function createSvgIcon(kind) {
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("width", kind === "pages" ? "15" : "16");
        svg.setAttribute("height", kind === "pages" ? "15" : "16");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "2");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");

        const addPath = (d) => {
            const p = document.createElementNS(svgNS, "path");
            p.setAttribute("d", d);
            svg.appendChild(p);
        };

        if (kind === "pages") {
            addPath("M7 17L17 7");
            addPath("M8 7h9v9");
        } else if (kind === "github") {
            svg.setAttribute("fill", "currentColor");
            svg.setAttribute("stroke", "none");
            addPath("M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.38-3.37-1.38-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z");
        } else if (kind === "settings") {
            svg.setAttribute("fill", "currentColor");
            svg.setAttribute("stroke", "none");
            addPath("M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.5.5 0 0 0-.49-.42h-3.84a.5.5 0 0 0-.49.42l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.49.38 1.03.7 1.62.94l.36 2.54a.5.5 0 0 0 .49.42h3.84a.5.5 0 0 0 .49-.42l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z");
        } else if (kind === "refresh") {
            addPath("M21 12a9 9 0 1 1-2.64-6.36");
            addPath("M21 3v6h-6");
        } else if (kind === "download") {
            addPath("M12 3v12");
            addPath("M7 10l5 5 5-5");
            addPath("M5 21h14");
        } else if (kind === "update") {
            addPath("M12 19V5");
            addPath("M7 10l5-5 5 5");
            addPath("M5 21h14");
        } else if (kind === "trash") {
            addPath("M3 6h18");
            addPath("M8 6V4h8v2");
            addPath("M19 6l-1 14H6L5 6");
        }
        return svg;
    }

    function closeInfoModal() {
        if (activeEscHandler) {
            window.removeEventListener("keydown", activeEscHandler);
            activeEscHandler = null;
        }
        activeModalPlugin = null;
        const existing = document.getElementById(MODAL_ID);
        if (existing) existing.remove();
    }

    function openInfoModal(plugin, pluginsRoot) {
        closeInfoModal();
        activeModalPlugin = { plugin, pluginsRoot };
        const t = tr();
        const copy = getLocalizedCopy(plugin);

        const backdrop = document.createElement("div");
        backdrop.id = MODAL_ID;
        backdrop.className = "supercord-modal-backdrop";
        backdrop.addEventListener("click", (ev) => {
            if (ev.target === backdrop) closeInfoModal();
        });

        const modal = document.createElement("div");
        modal.className = "supercord-modal";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");

        // Header
        const header = document.createElement("div");
        header.className = "supercord-modal-header";

        const tg = document.createElement("div");
        tg.className = "supercord-modal-title-group";
        const title = document.createElement("h2");
        title.className = "supercord-modal-title";
        title.textContent = String(plugin.name || plugin.id);

        const badge = document.createElement("span");
        badge.className = plugin.hasUpdate ? "supercord-badge supercord-badge-update" : "supercord-badge";
        if (plugin.hasUpdate && plugin.installedVersion && plugin.latestVersion) {
            badge.textContent = `v${plugin.installedVersion} → v${plugin.latestVersion}`;
        } else if (plugin.installedVersion) {
            badge.textContent = `v${plugin.installedVersion}`;
        } else if (plugin.latestVersion) {
            badge.textContent = `v${plugin.latestVersion}`;
        } else {
            badge.textContent = plugin.installed ? t.installedBadge : t.notInstalledBadge;
        }
        tg.append(title, badge);

        const hActions = document.createElement("div");
        hActions.className = "supercord-modal-actions";
        hActions.appendChild(createLangSwitcher());
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "supercord-close-btn";
        closeBtn.textContent = "×";
        closeBtn.title = t.closeTip;
        closeBtn.addEventListener("click", closeInfoModal);
        hActions.appendChild(closeBtn);
        header.append(tg, hActions);

        // Body: simple description -> advantages list -> optional remote demo.webm -> technical line
        const body = document.createElement("div");
        body.className = "supercord-modal-body";

        // Author badge linking to Savin's GitHub
        const authorBtn = document.createElement("button");
        authorBtn.type = "button";
        authorBtn.className = "supercord-author-link";
        authorBtn.style.alignSelf = "flex-start";
        authorBtn.title = t.authorTip;
        const ghTiny = createSvgIcon("github");
        ghTiny.setAttribute("width", "14");
        ghTiny.setAttribute("height", "14");
        const authorTxt = document.createElement("span");
        authorTxt.textContent = AUTHOR_NAME;
        authorBtn.append(ghTiny, authorTxt);
        authorBtn.addEventListener("click", () => getNativeBridge()?.openExternal(AUTHOR_GITHUB_URL));
        body.appendChild(authorBtn);

        const desc = document.createElement("p");
        desc.className = "supercord-modal-desc";
        desc.textContent = copy.summary;
        body.appendChild(desc);

        // Only render looping remote demo.webm BELOW the description if it exists
        if (plugin.previewUrl) {
            const previewWrap = document.createElement("div");
            previewWrap.className = "supercord-preview-wrap";
            const video = document.createElement("video");
            video.className = "supercord-preview-media";
            video.src = plugin.previewUrl;
            video.autoplay = true;
            video.loop = true;
            video.muted = true;
            video.playsInline = true;
            video.addEventListener("click", () => {
                if (video.paused) video.play().catch(() => {});
                else video.pause();
            });
            video.addEventListener("error", () => previewWrap.remove());
            previewWrap.appendChild(video);
            body.appendChild(previewWrap);
        }

        if (copy.advantages.length > 0) {
            const advBox = document.createElement("div");
            advBox.className = "supercord-advantages";
            const advTitle = document.createElement("div");
            advTitle.className = "supercord-advantages-title";
            advTitle.textContent = t.advantagesTitle;
            advBox.appendChild(advTitle);
            for (const line of copy.advantages) {
                const row = document.createElement("div");
                row.className = "supercord-advantage-item";
                const check = document.createElement("span");
                check.className = "supercord-advantage-check";
                check.textContent = "✓";
                const txt = document.createElement("span");
                txt.textContent = line;
                row.append(check, txt);
                advBox.appendChild(row);
            }
            body.appendChild(advBox);
        }

        if (copy.disclaimer) {
            const disc = document.createElement("p");
            disc.className = "supercord-disclaimer";
            disc.textContent = copy.disclaimer;
            body.appendChild(disc);
        }

        if (copy.tech) {
            const techP = document.createElement("p");
            techP.className = "supercord-tech-note";
            techP.textContent = `${t.techLabel} ${copy.tech}`;
            body.appendChild(techP);
        }

        // Icon-only footer
        const footer = document.createElement("div");
        footer.className = "supercord-modal-footer";

        const leftGroup = document.createElement("div");
        leftGroup.className = "supercord-modal-footer-group";
        if (plugin.url) {
            const ghBtn = document.createElement("button");
            ghBtn.type = "button";
            ghBtn.className = "supercord-icon-btn supercord-icon-btn-bordered";
            ghBtn.title = t.githubTip;
            ghBtn.setAttribute("aria-label", t.githubTip);
            ghBtn.appendChild(createSvgIcon("github"));
            ghBtn.addEventListener("click", () => getNativeBridge()?.openExternal(plugin.url));
            leftGroup.appendChild(ghBtn);
        }
        if (plugin.pagesUrl) {
            const webBtn = document.createElement("button");
            webBtn.type = "button";
            webBtn.className = "supercord-icon-btn supercord-icon-btn-bordered supercord-icon-btn-pages";
            webBtn.title = t.pagesTip;
            webBtn.setAttribute("aria-label", t.pagesTip);
            webBtn.appendChild(createSvgIcon("pages"));
            webBtn.addEventListener("click", () => getNativeBridge()?.openExternal(plugin.pagesUrl));
            leftGroup.appendChild(webBtn);
        }

        const rightGroup = document.createElement("div");
        rightGroup.className = "supercord-modal-footer-group";
        if (plugin.installed) {
            if (plugin.hasUpdate) {
                const updBtn = document.createElement("button");
                updBtn.type = "button";
                updBtn.className = "supercord-icon-btn supercord-icon-btn-brand";
                updBtn.title = `${t.updateTip} → v${plugin.latestVersion}`;
                updBtn.setAttribute("aria-label", t.updateTip);
                updBtn.appendChild(createSvgIcon("update"));
                updBtn.addEventListener("click", async () => {
                    updBtn.disabled = true;
                    await runPluginAction(plugin.id, "update");
                    closeInfoModal();
                });
                rightGroup.appendChild(updBtn);
            }
            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "supercord-icon-btn supercord-icon-btn-bordered supercord-icon-btn-danger";
            delBtn.title = t.uninstallTip;
            delBtn.setAttribute("aria-label", t.uninstallTip);
            delBtn.appendChild(createSvgIcon("trash"));
            delBtn.addEventListener("click", async () => {
                if (window.confirm(t.confirmUninstall(plugin.name || plugin.id))) {
                    await runPluginAction(plugin.id, "uninstall");
                    closeInfoModal();
                }
            });
            rightGroup.appendChild(delBtn);

            const gearBtn = document.createElement("button");
            gearBtn.type = "button";
            gearBtn.className = "supercord-icon-btn supercord-icon-btn-bordered";
            gearBtn.title = t.settingsTip;
            gearBtn.setAttribute("aria-label", t.settingsTip);
            gearBtn.appendChild(createSvgIcon("settings"));
            gearBtn.addEventListener("click", () => {
                closeInfoModal();
                openNativeVencordSettings(plugin, pluginsRoot);
            });
            rightGroup.appendChild(gearBtn);
        } else {
            const instBtn = document.createElement("button");
            instBtn.type = "button";
            instBtn.className = "supercord-icon-btn supercord-icon-btn-brand";
            instBtn.title = plugin.latestVersion ? `${t.installTip} v${plugin.latestVersion}` : t.noReleaseTip;
            instBtn.setAttribute("aria-label", t.installTip);
            instBtn.disabled = !plugin.latestVersion || !getNativeBridge();
            instBtn.appendChild(createSvgIcon("download"));
            instBtn.addEventListener("click", async () => {
                instBtn.disabled = true;
                await runPluginAction(plugin.id, "install");
                closeInfoModal();
            });
            rightGroup.appendChild(instBtn);
        }

        footer.append(leftGroup, rightGroup);
        modal.append(header, body, footer);
        backdrop.appendChild(modal);
        document.body.appendChild(backdrop);

        activeEscHandler = (ev) => {
            if (ev.key === "Escape") closeInfoModal();
        };
        window.addEventListener("keydown", activeEscHandler);
    }

    function renderSection(sectionEl, pluginsRoot) {
        sectionEl.innerHTML = "";
        const t = tr();

        const installedCount = uiState.plugins.filter(p => p.installed).length;
        const updatesCount = uiState.plugins.filter(p => p.hasUpdate).length;

        const header = document.createElement("div");
        header.className = "supercord-header";

        const left = document.createElement("div");
        left.className = "supercord-header-left";
        const bar = document.createElement("span");
        bar.className = "supercord-accent-bar";

        const avatar = document.createElement("img");
        avatar.className = "supercord-avatar";
        avatar.src = AUTHOR_AVATAR_URL;
        avatar.alt = AUTHOR_NAME;
        avatar.title = t.authorTip;
        avatar.addEventListener("error", () => avatar.remove());
        avatar.addEventListener("click", () => getNativeBridge()?.openExternal(AUTHOR_GITHUB_URL));

        const title = document.createElement("span");
        title.className = "supercord-title";
        title.textContent = "SuperCord";

        const verPill = document.createElement("span");
        verPill.className = uiState.selfUpdate?.hasUpdate
            ? "supercord-version-pill supercord-version-pill-update"
            : "supercord-version-pill";
        verPill.textContent = uiState.selfUpdate?.hasUpdate && uiState.selfUpdate?.latestVersion
            ? `v${uiState.version} → v${uiState.selfUpdate.latestVersion}`
            : `v${uiState.version}`;

        const meta = document.createElement("span");
        meta.className = "supercord-meta";
        const totalUpd = updatesCount + (uiState.selfUpdate?.hasUpdate ? 1 : 0);
        meta.textContent = t.installed(installedCount) +
            (totalUpd > 0 ? ` · ${t.updates(totalUpd)}` : "");
        left.append(bar, avatar, title, verPill, meta);

        const right = document.createElement("div");
        right.className = "supercord-header-right";

        const autoBtn = document.createElement("button");
        autoBtn.type = "button";
        autoBtn.className = "supercord-autoupdate-btn" + (uiState.autoUpdate ? " supercord-autoupdate-on" : "");
        autoBtn.setAttribute("role", "switch");
        autoBtn.setAttribute("aria-checked", uiState.autoUpdate ? "true" : "false");
        autoBtn.title = uiState.autoUpdate ? t.autoUpdateOn : t.autoUpdateOff;
        autoBtn.setAttribute("aria-label", autoBtn.title);
        autoBtn.disabled = !getNativeBridge();
        const autoDot = document.createElement("span");
        autoDot.className = "supercord-autoupdate-dot";
        const autoLbl = document.createElement("span");
        autoLbl.textContent = t.autoUpdateLabel;
        autoBtn.append(autoDot, autoLbl);
        autoBtn.addEventListener("click", async () => {
            const bridge = getNativeBridge();
            if (!bridge?.setAutoUpdate) return;
            const next = !uiState.autoUpdate;
            uiState.autoUpdate = next;
            scheduleSync();
            try {
                const res = await bridge.setAutoUpdate(next);
                if (res?.state) applyRemoteState(res.state);
                if (next) void runCheckUpdates(true);
            } catch {}
        });

        const pagesBtn = document.createElement("button");
        pagesBtn.type = "button";
        pagesBtn.className = "supercord-icon-btn supercord-icon-btn-bordered supercord-icon-btn-pages";
        pagesBtn.style.width = "26px";
        pagesBtn.style.height = "26px";
        pagesBtn.title = t.supercordPagesTip;
        pagesBtn.setAttribute("aria-label", t.supercordPagesTip);
        pagesBtn.appendChild(createSvgIcon("pages"));
        pagesBtn.addEventListener("click", () => {
            getNativeBridge()?.openExternal(uiState.homeUrl || SUPERCORD_REPO_URL);
        });

        const checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.className = "supercord-icon-btn supercord-icon-btn-bordered" + (uiState.checking ? " supercord-spin" : "");
        checkBtn.style.width = "26px";
        checkBtn.style.height = "26px";
        checkBtn.title = uiState.checking ? t.checking : t.checkUpdates;
        checkBtn.setAttribute("aria-label", t.checkUpdates);
        checkBtn.disabled = uiState.checking || !getNativeBridge();
        checkBtn.appendChild(createSvgIcon("refresh"));
        checkBtn.addEventListener("click", () => runCheckUpdates(true));

        right.append(autoBtn, pagesBtn, checkBtn);
        header.append(left, right);
        sectionEl.appendChild(header);

        if (uiState.pendingRestart) {
            const rb = document.createElement("div");
            rb.className = "supercord-restart-banner";
            const rmsg = document.createElement("span");
            rmsg.textContent = t.restartMsg;
            const rbtn = document.createElement("button");
            rbtn.type = "button";
            rbtn.className = "supercord-btn supercord-btn-brand";
            rbtn.textContent = t.restartBtn;
            rbtn.addEventListener("click", () => getNativeBridge()?.restartDiscord());
            rb.append(rmsg, rbtn);
            sectionEl.appendChild(rb);
        }

        if (uiState.safeModeActive) {
            const banner = document.createElement("div");
            banner.className = "supercord-safemode-banner";
            const msg = document.createElement("span");
            msg.textContent = t.safeModeMsg;
            const clearBtn = document.createElement("button");
            clearBtn.type = "button";
            clearBtn.className = "supercord-btn supercord-btn-brand";
            clearBtn.textContent = t.safeModeBtn;
            clearBtn.addEventListener("click", async () => {
                const bridge = getNativeBridge();
                if (!bridge) return;
                await bridge.clearSafeMode().catch(() => {});
                await bridge.restartDiscord().catch(() => {});
            });
            banner.append(msg, clearBtn);
            sectionEl.appendChild(banner);
        }

        const q = uiState.query.trim().toLowerCase();
        const visible = uiState.plugins.filter(p => {
            if (!q) return true;
            const copy = getLocalizedCopy(p);
            return (
                (p.name || "").toLowerCase().includes(q) ||
                (p.id || "").toLowerCase().includes(q) ||
                (p.description || "").toLowerCase().includes(q) ||
                copy.short.toLowerCase().includes(q)
            );
        });

        if (!visible.length) {
            const empty = document.createElement("div");
            empty.className = "supercord-empty";
            empty.textContent = q ? t.emptySearch : t.emptyNone;
            sectionEl.appendChild(empty);
            return;
        }

        const grid = document.createElement("div");
        grid.className = "supercord-grid";

        for (const plugin of visible) {
            const copy = getLocalizedCopy(plugin);
            const card = document.createElement("div");
            card.className = "supercord-card" + (plugin.installed ? "" : " supercord-card-uninstalled");
            card.dataset.pluginId = plugin.id;
            card.title = t.cardTip;

            const top = document.createElement("div");
            top.className = "supercord-card-top";

            const titleWrap = document.createElement("div");
            titleWrap.className = "supercord-card-title-wrap";

            const nameEl = document.createElement("span");
            nameEl.className = "supercord-card-name";
            nameEl.textContent = String(plugin.name || plugin.id);

            const badge = document.createElement("span");
            if (plugin.lastError) {
                badge.className = "supercord-badge supercord-badge-error";
                badge.textContent = "Error";
                badge.title = plugin.lastError;
            } else if (plugin.hasUpdate && plugin.installedVersion && plugin.latestVersion) {
                badge.className = "supercord-badge supercord-badge-update";
                badge.textContent = `v${plugin.installedVersion} → v${plugin.latestVersion}`;
            } else if (plugin.installed && plugin.installedVersion) {
                badge.className = "supercord-badge";
                badge.textContent = `v${plugin.installedVersion}`;
            } else if (plugin.installed) {
                badge.className = "supercord-badge";
                badge.textContent = t.installedBadge;
            } else {
                badge.className = "supercord-badge";
                badge.textContent = plugin.latestVersion ? `v${plugin.latestVersion}` : t.notInstalledBadge;
            }

            titleWrap.append(nameEl, badge);

            const controls = document.createElement("div");
            controls.className = "supercord-card-controls";
            const busyAction = uiState.busyPlugins[plugin.id] || null;
            const actionError = uiState.pluginErrors[plugin.id] || plugin.lastError || null;

            const pagesHref = plugin.pagesUrl || plugin.url;
            if (pagesHref) {
                const pagesBtn = document.createElement("button");
                pagesBtn.type = "button";
                pagesBtn.className = "supercord-icon-btn supercord-icon-btn-pages";
                pagesBtn.title = t.pagesTip;
                pagesBtn.setAttribute("aria-label", t.pagesTip);
                pagesBtn.appendChild(createSvgIcon("pages"));
                pagesBtn.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    getNativeBridge()?.openExternal(pagesHref);
                });
                controls.appendChild(pagesBtn);
            }

            if (plugin.installed) {
                if (plugin.hasUpdate) {
                    const updBtn = document.createElement("button");
                    updBtn.type = "button";
                    updBtn.className = "supercord-icon-btn supercord-icon-btn-brand" + (busyAction === "update" ? " supercord-spin" : "");
                    updBtn.style.width = "24px";
                    updBtn.style.height = "24px";
                    updBtn.title = `${t.updateTip} → v${plugin.latestVersion}`;
                    updBtn.setAttribute("aria-label", t.updateTip);
                    updBtn.disabled = Boolean(busyAction) || !getNativeBridge();
                    updBtn.appendChild(createSvgIcon("update"));
                    updBtn.addEventListener("click", (ev) => {
                        ev.stopPropagation();
                        runPluginAction(plugin.id, "update");
                    });
                    controls.appendChild(updBtn);
                }

                const delBtn = document.createElement("button");
                delBtn.type = "button";
                delBtn.className = "supercord-icon-btn supercord-icon-btn-danger";
                delBtn.title = t.uninstallTip;
                delBtn.setAttribute("aria-label", t.uninstallTip);
                delBtn.disabled = Boolean(busyAction) || !getNativeBridge();
                delBtn.appendChild(createSvgIcon("trash"));
                delBtn.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    if (window.confirm(t.confirmUninstall(plugin.name || plugin.id))) {
                        runPluginAction(plugin.id, "uninstall");
                    }
                });
                controls.appendChild(delBtn);

                const gearBtn = document.createElement("button");
                gearBtn.type = "button";
                gearBtn.className = "supercord-icon-btn";
                gearBtn.title = t.settingsTip;
                gearBtn.setAttribute("aria-label", t.settingsTip);
                gearBtn.appendChild(createSvgIcon("settings"));
                gearBtn.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    const ok = openNativeVencordSettings(plugin, pluginsRoot);
                    if (!ok) {
                        uiState.pluginErrors[plugin.id] = t.noSettingsErr;
                        scheduleSync();
                    }
                });
                controls.appendChild(gearBtn);

                const enabled = isPluginEnabledNative(plugin);
                const sw = document.createElement("button");
                sw.type = "button";
                sw.className = "supercord-switch";
                sw.setAttribute("role", "switch");
                sw.setAttribute("aria-checked", enabled ? "true" : "false");
                sw.setAttribute("aria-label", `${plugin.name || plugin.id}`);
                sw.disabled = Boolean(busyAction);
                sw.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    const next = sw.getAttribute("aria-checked") !== "true";
                    plugin.enabled = next;
                    sw.setAttribute("aria-checked", next ? "true" : "false");
                    triggerNativeToggle(plugin, next, pluginsRoot);
                });
                controls.appendChild(sw);
            } else {
                const instBtn = document.createElement("button");
                instBtn.type = "button";
                instBtn.className = "supercord-icon-btn supercord-icon-btn-brand" + (busyAction === "install" ? " supercord-spin" : "");
                instBtn.style.width = "26px";
                instBtn.style.height = "26px";
                instBtn.title = plugin.latestVersion ? `${t.installTip} v${plugin.latestVersion}` : t.noReleaseTip;
                instBtn.setAttribute("aria-label", t.installTip);
                instBtn.disabled = Boolean(busyAction) || !getNativeBridge() || !plugin.latestVersion;
                instBtn.appendChild(createSvgIcon("download"));
                instBtn.addEventListener("click", (ev) => {
                    ev.stopPropagation();
                    runPluginAction(plugin.id, "install");
                });
                controls.appendChild(instBtn);
            }

            top.append(titleWrap, controls);

            const desc = document.createElement("div");
            desc.className = "supercord-card-desc";
            desc.textContent = copy.short;

            card.append(top, desc);
            card.addEventListener("click", (ev) => {
                if (ev.target.closest("button, a, input, select")) return;
                openInfoModal(plugin, pluginsRoot);
            });

            if (actionError) {
                const errLine = document.createElement("div");
                errLine.className = "supercord-card-status";
                errLine.textContent = String(actionError);
                card.appendChild(errLine);
            }

            grid.appendChild(card);
        }

        sectionEl.appendChild(grid);
    }

    function dismissUpdateToast() {
        if (activeToastTimer) {
            clearTimeout(activeToastTimer);
            activeToastTimer = null;
        }
        const existing = document.getElementById(TOAST_ID);
        if (existing) existing.remove();
    }

    function showUpdateToast({ mode, count = 0, errorText = "" }) {
        dismissUpdateToast();
        if (!document.body) return;
        const t = tr();

        const toast = document.createElement("div");
        toast.id = TOAST_ID;
        toast.className = "supercord-toast" + (mode === "error" ? " supercord-toast-error" : "");
        toast.setAttribute("role", "status");

        const iconWrap = document.createElement("div");
        iconWrap.className = "supercord-toast-icon" + (mode === "updating" ? " supercord-spin" : "");
        iconWrap.appendChild(createSvgIcon(mode === "updating" ? "refresh" : "update"));

        const content = document.createElement("div");
        content.className = "supercord-toast-content";
        const titleEl = document.createElement("div");
        titleEl.className = "supercord-toast-title";
        const descEl = document.createElement("div");
        descEl.className = "supercord-toast-desc";

        if (mode === "updating") {
            titleEl.textContent = t.toastUpdatingTitle;
            descEl.textContent = t.toastUpdatingDesc;
        } else if (mode === "restart") {
            titleEl.textContent = t.toastRestartTitle;
            descEl.textContent = t.toastRestartDesc;
        } else if (mode === "error") {
            titleEl.textContent = t.toastErrorTitle;
            descEl.textContent = errorText || "";
        } else {
            titleEl.textContent = t.toastUpdateTitle(count);
            descEl.textContent = t.toastUpdateDesc;
        }
        content.append(titleEl, descEl);

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "supercord-toast-close";
        closeBtn.textContent = "×";
        closeBtn.title = t.closeTip;
        closeBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            dismissUpdateToast();
        });

        toast.append(iconWrap, content, closeBtn);

        let progressBar = null;
        if (mode !== "updating") {
            progressBar = document.createElement("div");
            progressBar.className = "supercord-toast-progress";
            progressBar.style.animationDuration = `${TOAST_DURATION_MS}ms`;
            toast.appendChild(progressBar);
        }

        if (mode === "available" || mode === "restart") {
            toast.addEventListener("click", async () => {
                const bridge = getNativeBridge();
                if (!bridge || uiState.updatingAll) return;
                if (mode === "restart") {
                    await bridge.restartDiscord?.();
                    return;
                }
                uiState.updatingAll = true;
                showUpdateToast({ mode: "updating" });
                try {
                    const res = await bridge.updateAll?.();
                    if (res?.state) applyRemoteState(res.state);
                    if (res && res.ok) {
                        await bridge.restartDiscord?.();
                    } else {
                        const errMsg = Array.isArray(res?.errors) && res.errors.length
                            ? res.errors.join(" · ")
                            : "Update failed";
                        showUpdateToast({ mode: "error", errorText: errMsg });
                    }
                } catch (err) {
                    showUpdateToast({ mode: "error", errorText: err?.message || String(err) });
                } finally {
                    uiState.updatingAll = false;
                }
            });
        }

        document.body.appendChild(toast);

        if (mode !== "updating") {
            let remaining = TOAST_DURATION_MS;
            let startedAt = Date.now();
            const scheduleDismiss = () => {
                if (activeToastTimer) clearTimeout(activeToastTimer);
                startedAt = Date.now();
                activeToastTimer = setTimeout(dismissUpdateToast, remaining);
            };
            toast.addEventListener("mouseenter", () => {
                if (activeToastTimer) {
                    clearTimeout(activeToastTimer);
                    activeToastTimer = null;
                    remaining = Math.max(800, remaining - (Date.now() - startedAt));
                }
                if (progressBar) progressBar.style.animationPlayState = "paused";
            });
            toast.addEventListener("mouseleave", () => {
                if (progressBar) progressBar.style.animationPlayState = "running";
                scheduleDismiss();
            });
            scheduleDismiss();
        }
    }

    function maybeNotifyUpdates(forceShow = false) {
        const outdatedPlugins = uiState.plugins.filter(p => p.hasUpdate);
        const selfUpd = Boolean(uiState.selfUpdate?.hasUpdate);
        const total = outdatedPlugins.length + (selfUpd ? 1 : 0);

        if (uiState.autoUpdatedThisRun && uiState.pendingRestart) {
            const key = `restart:${total}:${uiState.plugins.map(p => `${p.id}@${p.installedVersion}`).join(",")}`;
            if (forceShow || key !== lastShownToastKey) {
                lastShownToastKey = key;
                showUpdateToast({ mode: "restart" });
            }
            return;
        }

        if (total > 0) {
            const key = `upd:${selfUpd ? uiState.selfUpdate.latestVersion : ""}:${outdatedPlugins.map(p => `${p.id}@${p.latestVersion}`).join(",")}`;
            if (forceShow || key !== lastShownToastKey) {
                lastShownToastKey = key;
                showUpdateToast({ mode: "available", count: total });
            }
        }
    }

    function applyRemoteState(data, opts = {}) {
        if (!data || typeof data !== "object") return;
        if (data.version) uiState.version = data.version;
        uiState.safeModeActive = Boolean(data.safeModeActive);
        if (typeof data.autoUpdate === "boolean") uiState.autoUpdate = data.autoUpdate;
        if (data.homeUrl) uiState.homeUrl = data.homeUrl;
        if (data.selfUpdate) uiState.selfUpdate = data.selfUpdate;
        if (typeof data.autoUpdatedThisRun === "boolean") uiState.autoUpdatedThisRun = data.autoUpdatedThisRun;
        if (typeof data.pendingRestart === "boolean") uiState.pendingRestart = data.pendingRestart;
        if (Array.isArray(data.plugins)) {
            uiState.plugins = data.plugins;
        }
        uiState.lastError = data.error || null;
        normalizeEcosystemAuthors();
        scheduleSync();
        if (opts.notify) maybeNotifyUpdates(Boolean(opts.forceNotify));
    }

    async function runPluginAction(pluginId, action) {
        const bridge = getNativeBridge();
        if (!bridge || uiState.busyPlugins[pluginId]) return;
        uiState.busyPlugins[pluginId] = action;
        delete uiState.pluginErrors[pluginId];
        scheduleSync();
        try {
            let res;
            if (action === "install") res = await bridge.installPlugin(pluginId);
            else if (action === "update") res = await bridge.updatePlugin(pluginId);
            else if (action === "uninstall") res = await bridge.uninstallPlugin(pluginId);
            if (res?.state) applyRemoteState(res.state);
            if (res?.pendingRestart) uiState.pendingRestart = true;
            if (res && !res.ok) {
                uiState.pluginErrors[pluginId] = res.error || "Operation failed.";
            }
        } catch (err) {
            uiState.pluginErrors[pluginId] = err?.message || String(err);
        } finally {
            delete uiState.busyPlugins[pluginId];
            scheduleSync();
        }
    }

    async function refreshInitialState() {
        const bridge = getNativeBridge();
        if (!bridge || hasFetchedInitialState) return;
        hasFetchedInitialState = true;
        try {
            const st = await bridge.getState();
            applyRemoteState(st);
            const discovered = await bridge.checkUpdates({ force: false });
            applyRemoteState(discovered, { notify: true });
        } catch {}
    }

    async function runCheckUpdates(force) {
        const bridge = getNativeBridge();
        if (!bridge || uiState.checking) return;
        uiState.checking = true;
        scheduleSync();
        try {
            const data = await bridge.checkUpdates({ force: Boolean(force) });
            applyRemoteState(data, { notify: true, forceNotify: Boolean(force) });
        } catch (err) {
            uiState.lastError = err?.message || String(err);
        } finally {
            uiState.checking = false;
            scheduleSync();
        }
    }

    function syncMount() {
        rafPending = false;
        normalizeEcosystemAuthors();
        const searchInput = findPluginsSearchInput();
        if (!searchInput) {
            clearHiddenDuplicates();
            boundSearchInput = null;
            return;
        }

        const placement = findPluginsHeadingPlacement(searchInput);
        if (!placement || !placement.host) {
            clearHiddenDuplicates();
            return;
        }

        if (boundSearchInput !== searchInput) {
            boundSearchInput = searchInput;
            uiState.query = searchInput.value || "";
            searchInput.addEventListener("input", () => {
                uiState.query = searchInput.value || "";
                scheduleSync();
            });
        }

        let section = document.getElementById(SECTION_ID);
        if (!section) {
            section = document.createElement("section");
            section.id = SECTION_ID;
            section.className = "supercord-section";
            try {
                placement.host.insertBefore(section, placement.anchor);
            } catch {
                clearHiddenDuplicates();
                return;
            }
        } else if (section.parentElement !== placement.host || section.nextSibling !== placement.anchor) {
            try {
                placement.host.insertBefore(section, placement.anchor);
            } catch {}
        }

        renderSection(section, placement.pluginsRoot || placement.host);
        syncHiddenDuplicates(placement.pluginsRoot || document.body);
        refreshInitialState();
    }

    function scheduleSync() {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(syncMount);
    }

    const observer = new MutationObserver(() => {
        if (!document.getElementById(SECTION_ID)) {
            if (findPluginsSearchInput()) scheduleSync();
        }
    });

    function start() {
        normalizeEcosystemAuthors();
        if (document.body) {
            observer.observe(document.body, { childList: true, subtree: true });
            scheduleSync();
        } else {
            window.addEventListener("DOMContentLoaded", () => {
                normalizeEcosystemAuthors();
                observer.observe(document.body, { childList: true, subtree: true });
                scheduleSync();
            }, { once: true });
        }
        // Check for updates in the background shortly after Discord starts so the
        // 10s bottom-right notification & auto-update work even without opening Plugins.
        setTimeout(() => { void refreshInitialState(); }, 3000);
        console.log(`[SuperCord Manager] UI v${uiState.version} (${uiState.lang}) inicializada.`);
    }

    start();
})();
