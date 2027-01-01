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
    const NAV_ITEM_ID = "supercord-settings-nav-item";
    const SETTINGS_PAGE_ID = "supercord-settings-page";
    const MODAL_ID = "supercord-info-modal";
    const CONFIRM_MODAL_ID = "supercord-confirm-modal";
    const WELCOME_DIALOG_ID = "supercord-welcome-dialog";
    const TOAST_ID = "supercord-update-toast";
    const REC_NOTICE_ID = "supercord-rec-notice";
    const ALERT_BTN_ID = "supercord-topbar-alert";
    const ALERT_POPOVER_ID = "supercord-alert-popover";
    const HIDDEN_CLASS = "supercord-hidden-duplicate";
    const LANG_STORAGE_KEY = "supercord_ui_lang";
    const DISMISSED_ALERTS_KEY = "supercord_dismissed_alerts";
    const AUTHOR_NAME = "Savin";
    const AUTHOR_GITHUB_URL = "https://github.com/MVP-Savyn";
    const AUTHOR_AVATAR_URL = "https://github.com/MVP-Savyn.png?size=400";
    const SUPERCORD_REPO_URL = "https://github.com/MVP-Savyn/SuperCord";
    const TOAST_DURATION_MS = 10_000;
    const UPDATE_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000; // 6 hours
    const SETTINGS_MAX_PREVIEW_PLUGINS = 3;
    const HOME_ICON_LAYER_CLASS = "sc-home-icon-layer";
    const HOME_ICON_HOST_CLASS = "sc-home-icon-host";
    const HOME_ICON_STYLES = ["water", "gold", "darkmagic", "crystal", "ocean"];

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
            confirmUninstallTitle: "Confirmar desinstalación",
            cancelBtn: "Cancelar",
            confirmBtn: "Desinstalar",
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
            toastErrorTitle: "Error al actualizar",
            toastPartialRestartNote: "El resto ya está listo: reinicia Discord para aplicarlo.",
            externalToggleWarn: "Plugin externo: actívalo o desactívalo desde Vencord/Equicord.",
            toggleErr: "No se pudo guardar el estado del plugin.",
            winBtnTip: "Ventana y transparencia",
            winModalTitle: "Ventana y transparencia",
            winModalSubtitle: "Transparencia real sobre los fondos de Discord (texto e iconos siempre nítidos) sin romper Snap ni bordes.",
            winRealTransTitle: "Transparencia real",
            winRealTransDesc: "Usa transparencia nativa del sistema (mantiene bordes y animaciones). Desactiva automáticamente la transparencia de Vencord y aplica el cambio al reiniciar.",
            winRealTransDescMac: "Usa Vibrancy nativo de macOS (under-window). Desactiva automáticamente la transparencia de Vencord y aplica el cambio al reiniciar.",
            winRealTransDescLinux: "Usa transparencia nativa del compositor (X11/Wayland). Desactiva automáticamente la transparencia de Vencord y aplica el cambio al reiniciar.",
            winBgOpacityLabel: "Opacidad del fondo",
            winPerPanelTitle: "Opacidad por paneles",
            winPerPanelDesc: "Aplica distintos niveles de transparencia a servidores, canales/amigos, chat y barra superior en proporción a la opacidad principal.",
            winRestartNotice: "Reinicia Discord para aplicar la transparencia real sin fallos visuales.",
            winPreventMinTitle: "Evitar que Discord se abra minimizado",
            winPreventMinDesc: "Corrige IS_MINIMIZED / START_MINIMIZED, neutraliza --start-inactive al arrancar y centra ventanas fuera de pantalla.",
            winMotionWmTitle: "Compatibilidad con MotionWM",
            winMotionWmDesc: "Ajusta MotionWM a renderer = \"native\" para evitar ralentizaciones al enfocar Discord sin cambiar el tiling.",
            winMotionWmNotDetected: "No se detectó config.toml de MotionWM en este PC.",
            winMotionWmAppliedDesc: "Aplicado (renderer = \"native\"). Sin ralentizaciones al enfocar Discord.",
            winMotionWmFixBtn: "Aplicar",
            winMotionWmApplyingBtn: "Aplicando...",
            winMotionWmFixedBtn: "Aplicado",
            winMotionWmSaved: "MotionWM actualizado a renderer = \"native\".",
            winMotionWmSavedNoReload: "Guardado (renderer = \"native\"). Recarga o reinicia MotionWM.",
            winVencordWarn: "La transparencia nativa de Vencord está activada y rompe el comportamiento normal de la ventana.",
            winFixVencordBtn: "Corregir y reiniciar",
            winSavedLive: "Aplicado en vivo.",
            winSavedRestart: "Guardado. Reinicia Discord para aplicar el cambio completo.",
            settingsTabSubtitle: "Ajustes globales de SuperCord, actualizaciones automáticas, idioma y ventana.",
            settingsLangTitle: "Idioma",
            settingsLangDesc: "Se aplica a todas las descripciones, ventajas y paneles de SuperCord.",
            settingsUpdatesTitle: "Actualizaciones",
            settingsAutoUpdateTitle: "Auto-actualizar plugins y SuperCord",
            settingsAutoUpdateDesc: "Comprueba e instala nuevas versiones automáticamente al iniciar Discord.",
            settingsUpdateAllBtn: "Actualizar todo y reiniciar",
            settingsRestartDiscordBtn: "Reiniciar Discord",
            settingsOpenPluginsBtn: "Ir a Plugins",
            settingsTabBtnTip: "Abrir ajustes de SuperCord",
            settingsPluginsTitle: "Plugins",
            settingsViewAllPlugins: "Ver todos los plugins",
            settingsMorePluginsCount: (n) => `+${n} más`,
            alertTip: "Acciones recomendadas",
            alertDismissTip: "Ocultar estas alertas",
            alertApplyBtn: "Aplicar",
            alertApplyingBtn: "...",
            recUseSuperCordTrans: "Usar transparencia de SuperCord",
            recExitSafeMode: "Salir del modo seguro",
            recUpdatesAvail: (n) => `${n} actualización${n === 1 ? "" : "es"}`,
            welcomeCreatorLabel: "creador:",
            welcomeTagline: "Las mejoras que Discord necesita para ser perfecto.",
            welcomeCtaBtn: "Activar plugins principales",
            welcomeSkipBtn: "Saltar",
            welcomeAria: "Bienvenida a SuperCord",
            welcomeViewBtn: "Ver",
            welcomeViewTip: "Ver vídeo de demostración",
            welcomeInstalling: "Instalando...",
            welcomeInstalledRestart: "Listo al reiniciar",
            welcomeDoneBtn: "Configurar",
            welcomeRestartBtn: "Configurar",
            welcomeLoadingPlugins: "Cargando plugins...",
            welcomeNoPlugins: "No se encontraron plugins disponibles.",
            welcomeVideoClose: "Cerrar vídeo",
            welcomeVideoError: "No se pudo cargar el vídeo de demostración.",
            welcomeActivateTip: (name) => `Activar ${name}`,
            welcomeDeactivateTip: (name) => `Desactivar ${name}`,
            welcomeFooterManifesto: "SuperCord está hecho para mejorar Discord enormemente sin abusar de sus APIs, por lo que tiene incluso menos riesgo que los propios plugins de vencord como \"fake nitro\". ¡Disfrútalo!",
            homeIconToggleTitle: "Cambiar icono de Discord",
            homeIconToggleDesc: "Reemplaza el icono superior izquierdo de Discord por un icono estilizado de SuperCord.",
            homeIconAnimateTitle: "Animar icono",
            homeIconAnimateDesc: "Añade efectos sutiles según el estilo (olas 2D en agua, brillos en dorado, pulso arcano en magia oscura, etc.).",
            homeIconStyles: {
                water: "Agua",
                gold: "Dorado",
                darkmagic: "Magia oscura",
                crystal: "Cristal",
                ocean: "Océano"
            }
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
            confirmUninstallTitle: "Confirm uninstall",
            cancelBtn: "Cancel",
            confirmBtn: "Uninstall",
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
            toastErrorTitle: "Update error",
            toastPartialRestartNote: "Other updates are ready: restart Discord to apply them.",
            externalToggleWarn: "External plugin: toggle it from Vencord/Equicord.",
            toggleErr: "Could not save plugin toggle state.",
            winBtnTip: "Window & transparency",
            winModalTitle: "Window & transparency",
            winModalSubtitle: "Real transparency on Discord backgrounds (text and icons stay sharp) without breaking Snap or borders.",
            winRealTransTitle: "Real transparency",
            winRealTransDesc: "Uses native system transparency (keeps borders & animations). Automatically disables Vencord's native transparency and applies on restart.",
            winRealTransDescMac: "Uses native macOS Vibrancy (under-window). Automatically disables Vencord's native transparency and applies on restart.",
            winRealTransDescLinux: "Uses native compositor transparency (X11/Wayland). Automatically disables Vencord's native transparency and applies on restart.",
            winBgOpacityLabel: "Background opacity",
            winPerPanelTitle: "Per-panel opacity",
            winPerPanelDesc: "Applies layered transparency across server rail, channels/DMs, chat/friends, and top bar relative to the main opacity slider.",
            winRestartNotice: "Restart Discord to apply real transparency cleanly.",
            winPreventMinTitle: "Prevent Discord from starting minimized",
            winPreventMinDesc: "Fixes IS_MINIMIZED / START_MINIMIZED, overrides --start-inactive on boot, and clamps off-screen bounds.",
            winMotionWmTitle: "MotionWM compatibility",
            winMotionWmDesc: "Sets MotionWM to renderer = \"native\" to prevent lag when focusing Discord without changing tiling.",
            winMotionWmNotDetected: "MotionWM config.toml was not detected on this PC.",
            winMotionWmAppliedDesc: "Applied (renderer = \"native\"). No slowdown when focusing Discord.",
            winMotionWmFixBtn: "Apply",
            winMotionWmApplyingBtn: "Applying...",
            winMotionWmFixedBtn: "Applied",
            winMotionWmSaved: "MotionWM updated to renderer = \"native\".",
            winMotionWmSavedNoReload: "Saved (renderer = \"native\"). Reload or restart MotionWM.",
            winVencordWarn: "Vencord's native transparency is enabled and breaks normal window behavior.",
            winFixVencordBtn: "Fix & restart",
            winSavedLive: "Applied live.",
            winSavedRestart: "Saved. Restart Discord to fully apply.",
            settingsTabSubtitle: "Global SuperCord settings, auto-updates, language, and window translucency.",
            settingsLangTitle: "Language",
            settingsLangDesc: "Applies to all plugin descriptions, advantages, and SuperCord panels.",
            settingsUpdatesTitle: "Updates",
            settingsAutoUpdateTitle: "Auto-update plugins & SuperCord",
            settingsAutoUpdateDesc: "Automatically checks and installs new versions when Discord starts.",
            settingsUpdateAllBtn: "Update all & restart",
            settingsRestartDiscordBtn: "Restart Discord",
            settingsOpenPluginsBtn: "Go to Plugins",
            settingsTabBtnTip: "Open SuperCord settings",
            settingsPluginsTitle: "Plugins",
            settingsViewAllPlugins: "View all plugins",
            settingsMorePluginsCount: (n) => `+${n} more`,
            alertTip: "Recommended actions",
            alertDismissTip: "Hide these alerts",
            alertApplyBtn: "Apply",
            alertApplyingBtn: "...",
            recUseSuperCordTrans: "Use SuperCord transparency",
            recExitSafeMode: "Exit safe mode",
            recUpdatesAvail: (n) => `${n} update${n === 1 ? "" : "s"}`,
            welcomeCreatorLabel: "creator:",
            welcomeTagline: "The upgrades Discord needs to be perfect.",
            welcomeCtaBtn: "Enable core plugins",
            welcomeSkipBtn: "Skip",
            welcomeAria: "Welcome to SuperCord",
            welcomeViewBtn: "Watch",
            welcomeViewTip: "Watch preview video",
            welcomeInstalling: "Installing...",
            welcomeInstalledRestart: "Ready on restart",
            welcomeDoneBtn: "Configure",
            welcomeRestartBtn: "Configure",
            welcomeLoadingPlugins: "Loading plugins...",
            welcomeNoPlugins: "No plugins available right now.",
            welcomeVideoClose: "Close video",
            welcomeVideoError: "Could not load the preview video.",
            welcomeActivateTip: (name) => `Enable ${name}`,
            welcomeDeactivateTip: (name) => `Disable ${name}`,
            welcomeFooterManifesto: "SuperCord is built to massively upgrade Discord without abusing its APIs, making it even lower risk than Vencord's own plugins like \"fake nitro\". Enjoy!",
            homeIconToggleTitle: "Replace Discord home icon",
            homeIconToggleDesc: "Replaces Discord's top-left home icon with a stylized SuperCord icon.",
            homeIconAnimateTitle: "Animate icon",
            homeIconAnimateDesc: "Adds subtle style effects (2D waves on water, twinkling sparkles on gold, arcane pulse on dark magic, etc.).",
            homeIconStyles: {
                water: "Water",
                gold: "Gold",
                darkmagic: "Dark magic",
                crystal: "Crystal",
                ocean: "Ocean"
            }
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
            confirmUninstallTitle: "Confirmar desinstalação",
            cancelBtn: "Cancelar",
            confirmBtn: "Desinstalar",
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
            toastErrorTitle: "Erro ao atualizar",
            toastPartialRestartNote: "As outras atualizações estão prontas: reinicie o Discord.",
            externalToggleWarn: "Plugin externo: ative ou desative pelo Vencord/Equicord.",
            toggleErr: "Não foi possível guardar o estado do plugin.",
            winBtnTip: "Janela e transparência",
            winModalTitle: "Janela e transparência",
            winModalSubtitle: "Transparência real nos fundos do Discord (texto e ícones sempre nítidos) sem partir Snap ou bordas.",
            winRealTransTitle: "Transparência real",
            winRealTransDesc: "Usa transparência nativa do sistema (mantém bordas e animações). Desativa automaticamente a transparência do Vencord e aplica ao reiniciar.",
            winRealTransDescMac: "Usa Vibrancy nativo do macOS (under-window). Desativa automaticamente a transparência do Vencord e aplica ao reiniciar.",
            winRealTransDescLinux: "Usa transparência nativa do compositor (X11/Wayland). Desativa automaticamente a transparência do Vencord e aplica ao reiniciar.",
            winBgOpacityLabel: "Opacidade do fundo",
            winPerPanelTitle: "Opacidade por painéis",
            winPerPanelDesc: "Aplica níveis diferentes de transparência nos servidores, canais/DMs, chat e barra superior em proporção à opacidade principal.",
            winRestartNotice: "Reinicie o Discord para aplicar a transparência real.",
            winPreventMinTitle: "Evitar que o Discord abra minimizado",
            winPreventMinDesc: "Corrige IS_MINIMIZED / START_MINIMIZED e --start-inactive ao iniciar.",
            winMotionWmTitle: "Compatibilidade com MotionWM",
            winMotionWmDesc: "Define MotionWM para renderer = \"native\" para evitar lentidão ao focar o Discord sem alterar o tiling.",
            winMotionWmNotDetected: "config.toml do MotionWM não detetado neste PC.",
            winMotionWmAppliedDesc: "Aplicado (renderer = \"native\"). Sem lentidão ao focar o Discord.",
            winMotionWmFixBtn: "Aplicar",
            winMotionWmApplyingBtn: "Aplicando...",
            winMotionWmFixedBtn: "Aplicado",
            winMotionWmSaved: "MotionWM atualizado para renderer = \"native\".",
            winMotionWmSavedNoReload: "Guardado (renderer = \"native\"). Recarregue ou reinicie o MotionWM.",
            winVencordWarn: "A transparência nativa do Vencord está ativa e prejudica o comportamento da janela.",
            winFixVencordBtn: "Corrigir e reiniciar",
            winSavedLive: "Aplicado ao vivo.",
            winSavedRestart: "Guardado. Reinicie o Discord para aplicar totalmente.",
            settingsTabSubtitle: "Definições globais do SuperCord, atualizações automáticas, idioma e janela.",
            settingsLangTitle: "Idioma",
            settingsLangDesc: "Aplica-se a todas as descrições, vantagens e painéis do SuperCord.",
            settingsUpdatesTitle: "Atualizações",
            settingsAutoUpdateTitle: "Atualizar plugins e SuperCord automaticamente",
            settingsAutoUpdateDesc: "Verifica e instala novas versões automaticamente ao abrir o Discord.",
            settingsUpdateAllBtn: "Atualizar tudo e reiniciar",
            settingsRestartDiscordBtn: "Reiniciar Discord",
            settingsOpenPluginsBtn: "Ir para Plugins",
            settingsTabBtnTip: "Abrir definições do SuperCord",
            settingsPluginsTitle: "Plugins",
            settingsViewAllPlugins: "Ver todos os plugins",
            settingsMorePluginsCount: (n) => `+${n} mais`,
            alertTip: "Ações recomendadas",
            alertDismissTip: "Ocultar estes alertas",
            alertApplyBtn: "Aplicar",
            alertApplyingBtn: "...",
            recUseSuperCordTrans: "Usar transparência do SuperCord",
            recExitSafeMode: "Sair do modo seguro",
            recUpdatesAvail: (n) => `${n} atualizaç${n === 1 ? "ão" : "ões"}`,
            welcomeCreatorLabel: "criador:",
            welcomeTagline: "As melhorias que o Discord precisa para ser perfeito.",
            welcomeCtaBtn: "Ativar plugins principais",
            welcomeSkipBtn: "Pular",
            welcomeAria: "Boas-vindas ao SuperCord",
            welcomeViewBtn: "Ver",
            welcomeViewTip: "Ver vídeo de demonstração",
            welcomeInstalling: "Instalando...",
            welcomeInstalledRestart: "Pronto ao reiniciar",
            welcomeDoneBtn: "Configurar",
            welcomeRestartBtn: "Configurar",
            welcomeLoadingPlugins: "Carregando plugins...",
            welcomeNoPlugins: "Nenhum plugin disponível no momento.",
            welcomeVideoClose: "Fechar vídeo",
            welcomeVideoError: "Não foi possível carregar o vídeo de demonstração.",
            welcomeActivateTip: (name) => `Ativar ${name}`,
            welcomeDeactivateTip: (name) => `Desativar ${name}`,
            welcomeFooterManifesto: "O SuperCord foi feito para melhorar muito o Discord sem abusar das suas APIs, tendo ainda menos risco do que plugins do próprio Vencord como \"fake nitro\". Aproveite!",
            homeIconToggleTitle: "Trocar ícone do Discord",
            homeIconToggleDesc: "Substitui o ícone superior esquerdo do Discord por um ícone estilizado do SuperCord.",
            homeIconAnimateTitle: "Animar ícone",
            homeIconAnimateDesc: "Adiciona efeitos sutis conforme o estilo (ondas 2D em água, brilhos em dourado, pulso arcano em magia negra, etc.).",
            homeIconStyles: {
                water: "Água",
                gold: "Dourado",
                darkmagic: "Magia negra",
                crystal: "Cristal",
                ocean: "Oceano"
            }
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
            confirmUninstallTitle: "Confirmer la désinstallation",
            cancelBtn: "Annuler",
            confirmBtn: "Désinstaller",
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
            toastErrorTitle: "Erreur de mise à jour",
            toastPartialRestartNote: "Les autres mises à jour sont prêtes : redémarrez Discord.",
            externalToggleWarn: "Plugin externe : activez-le depuis Vencord/Equicord.",
            toggleErr: "Impossible d'enregistrer l'état du plugin.",
            winBtnTip: "Fenêtre et transparence",
            winModalTitle: "Fenêtre et transparence",
            winModalSubtitle: "Vraie transparence des fonds de Discord (texte et icônes toujours nets) sans casser Snap ni les bordures.",
            winRealTransTitle: "Transparence réelle",
            winRealTransDesc: "Utilise la transparence native du système (conserve bordures et animations). Désactive la transparence de Vencord et s'applique au redémarrage.",
            winRealTransDescMac: "Utilise Vibrancy natif de macOS (under-window). Désactive la transparence de Vencord et s'applique au redémarrage.",
            winRealTransDescLinux: "Utilise la transparence native du compositeur (X11/Wayland). Désactive la transparence de Vencord et s'applique au redémarrage.",
            winBgOpacityLabel: "Opacité du fond",
            winPerPanelTitle: "Opacité par panneau",
            winPerPanelDesc: "Applique différents niveaux de transparence aux serveurs, salons/MP, chat et barre supérieure selon l'opacité principale.",
            winRestartNotice: "Redémarrez Discord pour appliquer la transparence réelle.",
            winPreventMinTitle: "Empêcher Discord de démarrer réduit",
            winPreventMinDesc: "Corrige IS_MINIMIZED / START_MINIMIZED et --start-inactive au démarrage.",
            winMotionWmTitle: "Compatibilité MotionWM",
            winMotionWmDesc: "Passe MotionWM en renderer = \"native\" pour éviter les ralentissements au focus sans changer le tiling.",
            winMotionWmNotDetected: "config.toml de MotionWM non détecté sur ce PC.",
            winMotionWmAppliedDesc: "Appliqué (renderer = \"native\"). Aucun ralentissement au focus.",
            winMotionWmFixBtn: "Appliquer",
            winMotionWmApplyingBtn: "Application...",
            winMotionWmFixedBtn: "Appliqué",
            winMotionWmSaved: "MotionWM mis à jour en renderer = \"native\".",
            winMotionWmSavedNoReload: "Enregistré (renderer = \"native\"). Rechargez ou redémarrez MotionWM.",
            winVencordWarn: "La transparence native de Vencord est activée et perturbe la fenêtre.",
            winFixVencordBtn: "Corriger et redémarrer",
            winSavedLive: "Appliqué en direct.",
            winSavedRestart: "Enregistré. Redémarrez Discord pour appliquer.",
            settingsTabSubtitle: "Paramètres globaux SuperCord, mises à jour automatiques, langue et fenêtre.",
            settingsLangTitle: "Langue",
            settingsLangDesc: "S'applique à toutes les descriptions, avantages et panneaux SuperCord.",
            settingsUpdatesTitle: "Mises à jour",
            settingsAutoUpdateTitle: "Mise à jour auto des plugins et SuperCord",
            settingsAutoUpdateDesc: "Vérifie et installe automatiquement les nouvelles versions au démarrage.",
            settingsUpdateAllBtn: "Tout mettre à jour et redémarrer",
            settingsRestartDiscordBtn: "Redémarrer Discord",
            settingsOpenPluginsBtn: "Aller aux Plugins",
            settingsTabBtnTip: "Ouvrir les paramètres SuperCord",
            settingsPluginsTitle: "Plugins",
            settingsViewAllPlugins: "Voir tous les plugins",
            settingsMorePluginsCount: (n) => `+${n} de plus`,
            alertTip: "Actions recommandées",
            alertDismissTip: "Masquer ces alertes",
            alertApplyBtn: "Appliquer",
            alertApplyingBtn: "...",
            recUseSuperCordTrans: "Utiliser la transparence SuperCord",
            recExitSafeMode: "Quitter le mode sans échec",
            recUpdatesAvail: (n) => `${n} mise${n === 1 ? "" : "s"} à jour`,
            welcomeCreatorLabel: "créateur :",
            welcomeTagline: "Les améliorations dont Discord a besoin pour être parfait.",
            welcomeCtaBtn: "Activer les plugins principaux",
            welcomeSkipBtn: "Passer",
            welcomeAria: "Bienvenue sur SuperCord",
            welcomeViewBtn: "Voir",
            welcomeViewTip: "Voir la vidéo de démonstration",
            welcomeInstalling: "Installation...",
            welcomeInstalledRestart: "Prêt au redémarrage",
            welcomeDoneBtn: "Configurer",
            welcomeRestartBtn: "Configurer",
            welcomeLoadingPlugins: "Chargement des plugins...",
            welcomeNoPlugins: "Aucun plugin disponible pour le moment.",
            welcomeVideoClose: "Fermer la vidéo",
            welcomeVideoError: "Impossible de charger la vidéo de démonstration.",
            welcomeActivateTip: (name) => `Activer ${name}`,
            welcomeDeactivateTip: (name) => `Désactiver ${name}`,
            welcomeFooterManifesto: "SuperCord est conçu pour améliorer énormément Discord sans abuser de ses API, avec encore moins de risque que les plugins intégrés de Vencord comme \"fake nitro\". Profitez-en !",
            homeIconToggleTitle: "Changer l'icône de Discord",
            homeIconToggleDesc: "Remplace l'icône en haut à gauche de Discord par une icône SuperCord stylisée.",
            homeIconAnimateTitle: "Animer l'icône",
            homeIconAnimateDesc: "Ajoute des effets subtils selon le style (vagues 2D sur l'eau, éclats dorés, aura arcane sur magie noire, etc.).",
            homeIconStyles: {
                water: "Eau",
                gold: "Doré",
                darkmagic: "Magie noire",
                crystal: "Cristal",
                ocean: "Océan"
            }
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
        version: "0.2.2",
        safeModeActive: false,
        safeModeCount: 0,
        welcomeShown: true,
        loadedPlugins: []
    };

    const uiState = {
        version: bootstrap.version || "0.2.2",
        lang: detectInitialLang(),
        safeModeActive: Boolean(bootstrap.safeModeActive),
        welcomeShown: Boolean(bootstrap.welcomeShown),
        plugins: (bootstrap.loadedPlugins || []).map(p => ({
            id: p.id,
            name: p.name || p.id,
            aliases: [p.id, p.name].filter(Boolean),
            description: p.description || "",
            i18n: (p.i18n && typeof p.i18n === "object" && !Array.isArray(p.i18n)) ? p.i18n : null,
            icon: (typeof p.icon === "string" && (/^data:image\//i.test(p.icon) || /^https:\/\//i.test(p.icon))) ? p.icon : null,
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
        })).sort((a, b) => String(a.name || a.id).localeCompare(String(b.name || b.id), undefined, { sensitivity: "base" })),
        checking: false,
        updatingAll: false,
        autoUpdate: false,
        homeUrl: SUPERCORD_REPO_URL,
        selfUpdate: { hasUpdate: false, latestVersion: null, pagesUrl: SUPERCORD_REPO_URL },
        autoUpdatedThisRun: false,
        lastUpdateErrors: [],
        pendingRestart: false,
        busyPlugins: {},
        pluginErrors: {},
        query: "",
        lastError: null,
        platform: bootstrap.platform || "",
        vencordTransparent: false,
        motionWm: { detected: false, renderer: null, isFixed: false },
        motionWmBusy: false,
        window: (() => {
            const bw = bootstrap.window;
            if (bw && typeof bw === "object") {
                const legacyMode = String(bw.mode || "off").toLowerCase();
                return {
                    realTransparency: typeof bw.realTransparency === "boolean" ? bw.realTransparency : legacyMode !== "off",
                    bgOpacity: typeof bw.bgOpacity === "number" ? bw.bgOpacity : 0.38,
                    perPanelOpacity: Boolean(bw.perPanelOpacity),
                    blurEnabled: typeof bw.blurEnabled === "boolean" ? bw.blurEnabled : (legacyMode === "acrylic" || legacyMode === "mica" || legacyMode === "tabbed"),
                    blurPx: typeof bw.blurPx === "number" ? bw.blurPx : 14,
                    clearVisionStyle: Boolean(bw.clearVisionStyle),
                    preventStartMinimized: bw.preventStartMinimized !== false,
                    homeIconEnabled: Boolean(bw.homeIconEnabled),
                    homeIconStyle: HOME_ICON_STYLES.includes(String(bw.homeIconStyle || "").toLowerCase())
                        ? String(bw.homeIconStyle).toLowerCase()
                        : "water",
                    homeIconAnimate: Boolean(bw.homeIconAnimate)
                };
            }
            return {
                realTransparency: false,
                bgOpacity: 0.38,
                perPanelOpacity: false,
                blurEnabled: false,
                blurPx: 14,
                clearVisionStyle: false,
                preventStartMinimized: true,
                homeIconEnabled: false,
                homeIconStyle: "water",
                homeIconAnimate: false
            };
        })()
    };

    const CLEARVISION_STYLE_ID = "supercord-clearvision-css";
    const GLASS_OVERRIDES_STYLE_ID = "supercord-glass-overrides";
    let clearVisionCssCache = (typeof bootstrap.clearVisionCss === "string" && bootstrap.clearVisionCss.length > 10_000)
        ? bootstrap.clearVisionCss
        : null;
    let clearVisionLoading = false;
    let windowCfgSeq = 0;
    let headObserver = null;
    let waitForHeadObserver = null;
    let htmlClassObserver = null;
    let panelsFadeObserver = null;
    let observedPanelsEl = null;
    let panelsFadeRaf = false;
    let movingGlassOverrides = false;

    function buildGlassOverridesCss() {
        // NOTE: This stylesheet is ONLY injected when bootRealTransparency === true.
        // Do NOT gate its selectors on `html.supercord-glass-mode`: Discord's React app
        // overwrites `document.documentElement.className` when toggling `app-focused` on
        // window blur/focus, which wipes custom classes off <html>!
        return `
:root,
html,
html.theme-dark,
html.theme-darker,
html.theme-midnight,
html.visual-refresh,
html body,
html #app-mount,
html .theme-dark,
html .theme-darker,
html .theme-midnight,
html .visual-refresh {
    --background-image: none !important;
    --background-shading: transparent !important;
    --hsl-background-shading: transparent !important;
    --background-shading-percent: 0% !important;
    --background-primary: transparent !important;
    --background-secondary: transparent !important;
    --background-secondary-alt: rgba(0, 0, 0, 0.18) !important;
    --background-tertiary: transparent !important;
    --background-floating: rgba(0, 0, 0, 0.72) !important;
    --bg-base-primary: transparent !important;
    --bg-base-secondary: transparent !important;
    --bg-base-tertiary: transparent !important;
    --bg-base-low: transparent !important;
    --bg-base-lower: transparent !important;
    --bg-base-lowest: transparent !important;
    --bg-overlay-chat: transparent !important;
    --bg-overlay-app-frame: transparent !important;
    --channeltextarea-background: rgba(255, 255, 255, 0.06) !important;
    --background-base-low: transparent !important;
    --background-base-lower: transparent !important;
    --background-base-lowest: transparent !important;
    --background-gradient-low: transparent !important;
    --background-gradient-lower: transparent !important;
    --background-gradient-lowest: transparent !important;
    --background-gradient-high: transparent !important;
    --background-gradient-higher: transparent !important;
    --background-gradient-highest: transparent !important;
    --background-gradient-chat: transparent !important;
    --app-frame-background: transparent !important;
    --home-background: transparent !important;
    --chat-background-default: transparent !important;
    --custom-channel-members-bg: transparent !important;
    --custom-theme-background: transparent !important;
    --__header-bar-background: transparent !important;
    --modal-background: rgba(0, 0, 0, 0.42) !important;
    --modal-footer-background: rgba(0, 0, 0, 0.34) !important;
    --background-surface-high: rgba(0, 0, 0, 0.28) !important;
    --background-surface-higher: rgba(0, 0, 0, 0.36) !important;
    --background-surface-highest: rgba(0, 0, 0, 0.48) !important;
    --user-popout-image: none !important;
    --user-modal-image: none !important;
    --card-shading: rgba(0, 0, 0, 0.22) !important;
    --popout-shading: rgba(0, 0, 0, 0.72) !important;
    --modal-shading: rgba(0, 0, 0, 0.45) !important;
    --input-shading: rgba(255, 255, 255, 0.06) !important;
    --main-color: #2780e6 !important;
    --hover-color: #1e63b3 !important;
    --channel-selected-bg: var(--main-color) !important;
    --channel-unread: var(--main-color) !important;
    --channel-unread-hover: var(--hover-color) !important;
    --focus-color: var(--main-color) !important;
}
html,
html body {
    background: transparent !important;
    background-color: transparent !important;
}
html #app-mount {
    background: rgba(0, 0, 0, var(--sc-bg-alpha, 0.38)) !important;
    background-color: rgba(0, 0, 0, var(--sc-bg-alpha, 0.38)) !important;
}
html [class*="appMount_"],
html [class*="app_"],
html [class*="bg_"],
html [class*="layers_"],
html [class*="layer_"],
html [class*="base_"],
html [class*="content_"],
html [class*="page_"],
html nav[class*="guilds_"],
html [class*="guilds_"] [class*="scroller_"],
html [class*="guilds_"] [class*="tree_"],
html [class*="sidebar_"],
html [class*="sidebar_"]::before,
html [class*="sidebar_"]::after,
html [class*="sidebar_"] > div,
html [class*="sidebar_"] [class*="container_"],
html [class*="sidebar_"] [class*="scroller_"],
html [class*="sidebar_"] [class*="scrollerBase_"],
html [class*="sidebarList_"],
html [class*="sidebarList_"]::before,
html [class*="sidebarList_"]::after,
html [class*="sidebarList_"] > div,
html [class*="sidebarList_"] nav,
html [class*="sidebarList_"] [class*="container_"],
html [class*="sidebarList_"] [class*="scroller_"],
html [class*="sidebarList_"] [class*="scrollerBase_"],
html [class*="privateChannels_"],
html [class*="privateChannels_"] [class*="scroller_"],
html [class*="panels_"],
html [class*="panels_"]::before,
html [class*="panels_"]::after,
html [class*="panels_"] > div,
html [class*="panels_"] [class*="mask_"],
html [class*="panels_"] [class*="backdrop_"],
html [class*="panels_"] [class*="overlay_"],
html [class*="panels_"] [class*="scrim_"],
html [class*="panels_"] [data-testid*="quest"],
html [class*="panels_"] [data-testid*="quest"]::before,
html [class*="panels_"] [data-testid*="quest"]::after,
html [class*="sidebar_"] > [class*="mask_"],
html [class*="sidebar_"] > [class*="backdrop_"],
html [class*="sidebar_"] > [class*="overlay_"],
html [class*="sidebar_"] > [class*="scrim_"],
html [class*="chat_"],
html [class*="chat_"] > [class*="content_"],
html [class*="chatContent_"],
html [class*="chatContent_"] > main,
html [class*="channelChatWrapper_"],
html [class*="channelCallWrapper_"],
html [class*="channelCallWrapper_"]::before,
html [class*="channelCallWrapper_"]::after,
html [class*="voiceCallWrapper_"],
html [class*="voiceCallWrapper_"]::before,
html [class*="voiceCallWrapper_"]::after,
html [class*="callContainer_"],
html [class*="callContainer_"]::before,
html [class*="callContainer_"]::after,
html [class*="callContainer_"] > div:not(button):not([role="button"]):not(.cc-activity-tile):not(.cc-activity-invite),
html [class*="callContainer_"] > div:not(.cc-activity-tile):not(.cc-activity-invite) > div:not(button):not([role="button"]):not([class*="tile_"]):not(.cc-activity-tile):not(.cc-activity-invite),
html [class*="callContainer_"] > div:not(.cc-activity-tile):not(.cc-activity-invite) > div:not(.cc-activity-tile):not(.cc-activity-invite) > div:not(button):not([role="button"]):not([class*="tile_"]):not(.cc-activity-tile):not(.cc-activity-invite),
html [class*="callContainer_"] [class*="wrapper_"]:not([class*="tile_"] *),
html [class*="callContainer_"] [class*="wrapper_"]:not([class*="tile_"] *)::before,
html [class*="callContainer_"] [class*="wrapper_"]:not([class*="tile_"] *)::after,
html [class*="callContainer_"] [class*="root_"]:not([class*="tile_"] *),
html [class*="callContainer_"] [class*="root_"]:not([class*="tile_"] *)::before,
html [class*="callContainer_"] [class*="root_"]:not([class*="tile_"] *)::after,
html [class*="callContainer_"] [class*="videoGrid_"],
html [class*="callContainer_"] [class*="videoGridWrapper_"],
html [class*="callContainer_"] [class*="videoWrapper_"],
html [class*="callContainer_"] [class*="scroller_"],
html [class*="callContainer_"] [class*="gradient"],
html [class*="callContainer_"] [class*="gradient"]::before,
html [class*="callContainer_"] [class*="gradient"]::after,
html [class*="callContainer_"] [class*="background_"]:not([class*="tile_"] *):not([class*="avatar"] *),
html [class*="callContainer_"] [class*="background_"]:not([class*="tile_"] *):not([class*="avatar"] *)::before,
html [class*="callContainer_"] [class*="background_"]:not([class*="tile_"] *):not([class*="avatar"] *)::after,
html [class*="callContainer_"] [class*="backdrop_"]:not(.cc-url-modal-backdrop),
html [class*="callContainer_"] [class*="overlay_"]:not([class*="tile_"] *),
html [class*="callContainer_"] [class*="noVideo_"],
html [class*="callContainer_"] [class*="idle_"],
html [class*="callContainer_"] [class*="minimum_"],
html [class*="callContainer_"] [class*="empty"]:not(button):not([role="button"]),
html [class*="callContainer_"] [class*="lobby"],
html [class*="channelCallWrapper_"] [class*="wrapper_"]:not([class*="tile_"] *),
html [class*="channelCallWrapper_"] [class*="root_"]:not([class*="tile_"] *),
html [class*="channelCallWrapper_"] [class*="background_"]:not([class*="tile_"] *),
html [class*="channelCallWrapper_"] [class*="gradient"],
html [class*="voiceCallWrapper_"] [class*="wrapper_"]:not([class*="tile_"] *),
html [class*="voiceCallWrapper_"] [class*="root_"]:not([class*="tile_"] *),
html [class*="voiceCallWrapper_"] [class*="background_"]:not([class*="tile_"] *),
html [class*="voiceCallWrapper_"] [class*="gradient"],
html [class*="channelChatWrapper_"] [class*="wrapper_"]:not([class*="tile_"] *),
html [class*="channelChatWrapper_"] [class*="gradient"],
html [class*="wrapper_"][class*="minimum_"],
html [class*="wrapper_"][class*="minimum_"]::before,
html [class*="wrapper_"][class*="minimum_"]::after,
html [class*="wrapper_"][class*="minimum_"] > div:not(button):not([role="button"]),
html [class*="wrapper_"][class*="video_"],
html [class*="videoGridWrapper_"],
html [class*="videoBackground_"],
html [class*="callBackground_"],
html [class*="gradientBackground_"],
html [class*="gradientBackground_"]::before,
html [class*="gradientBackground_"]::after,
html [class*="gradientBackground_"] > div:not(button):not([role="button"]),
html [class*="gradientContainer_"],
html [class*="gradientContainer_"]::before,
html [class*="gradientContainer_"]::after,
html [class*="gradientContainer_"] > div:not(button):not([role="button"]),
html [class*="root_"][class*="idle_"],
html [class*="root_"][class*="idle_"]::before,
html [class*="root_"][class*="idle_"]::after,
html [class*="root_"][class*="video_"],
html [class*="noChannel_"],
html [class*="chatGradient"],
html [class*="gradientTop_"],
html [class*="gradientBottom_"],
html [class*="members_"],
html [class*="membersWrap_"],
html [class*="members_"] [class*="scroller_"],
html [class*="container_"][class*="themed_"],
html [class*="subtitleContainer_"],
html [class*="title_"][class*="container_"],
html [class*="bar_"][class*="systemBar_"],
html [class*="titleBar_"],
html [class*="nowPlayingColumn_"],
html [class*="container_"][class*="tabBody_"],
html [class*="peopleColumn_"],
html .supercord-settings-dialog,
html .supercord-settings-dialog > div,
html .supercord-settings-dialog > div > div,
html .supercord-settings-dialog [class*="modal"],
html .supercord-settings-dialog [class*="root_"],
html .supercord-settings-dialog [class*="content"],
html .supercord-settings-dialog [class*="sidebar"],
html .supercord-settings-dialog [class*="scroller"],
html .supercord-settings-dialog [class*="panel"],
html .supercord-settings-dialog [class*="standardSidebarView"],
html .supercord-settings-dialog [class*="contentRegion"],
html .supercord-settings-dialog [class*="sidebarRegion"],
html .supercord-settings-dialog [class*="header"],
html .supercord-settings-dialog [class*="footer"],
html .supercord-settings-dialog [role="tabpanel"],
html [class*="standardSidebarView_"],
html [class*="contentRegion_"],
html [class*="contentRegionScroller_"],
html [class*="sidebarRegion_"],
html [class*="sidebarRegionScroller_"] {
    background: transparent !important;
    background-color: transparent !important;
    background-image: none !important;
}
/* Hide Discord's decorative animated purple/blue gradient layer and fixed-height SVG backdrop in empty voice channels */
html [class*="pulseGradient_"],
html [class*="pulseBackground_"],
html [class*="gradientBackground_"] [class*="pulse"],
html [class*="gradientBackground_"] > canvas,
html [class*="callContainer_"] [class*="container_"]:has([class*="joinButton_"]) > svg,
html [class*="callContainer_"] > [class*="root_"] > div > [class*="container_"] > svg {
    display: none !important;
}
html [class*="gradientBackground_"],
html [class*="callContainer_"] [class*="gradient"] {
    box-shadow: none !important;
}
html #supercord-settings-page {
    background: transparent !important;
    background-color: transparent !important;
}

/* Keep expanded user profile popouts & modals darker (pure black, no blur or tint) */
html .user-profile-popout:not(.custom-user-profile-theme),
html .user-profile-modal:not(.custom-user-profile-theme),
html .user-profile-modal-v2:not(.custom-user-profile-theme),
html [class*="accountProfilePopoutWrapper_"] > [class*="outer_"]:not(.custom-user-profile-theme) {
    background: rgba(0, 0, 0, 0.88) !important;
    background-color: rgba(0, 0, 0, 0.88) !important;
    backdrop-filter: none !important;
}

/* Proportional per-panel opacity mode: #app-mount stays fully transparent so each
   zone sits subtly near the main --sc-bg-alpha value (user/call panel darkest). */
html.supercord-glass-mode[data-sc-per-panel="1"] #app-mount,
html[data-sc-per-panel="1"] #app-mount {
    background: transparent !important;
    background-color: transparent !important;
}
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="base_"] > [class*="bar_"],
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="bar_"][class*="systemBar_"],
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="titleBar_"],
html[data-sc-per-panel="1"] [class*="base_"] > [class*="bar_"],
html[data-sc-per-panel="1"] [class*="bar_"][class*="systemBar_"],
html[data-sc-per-panel="1"] [class*="titleBar_"] {
    background: rgba(0, 0, 0, calc(var(--sc-bg-alpha, 0.5) * 0.78)) !important;
    background-color: rgba(0, 0, 0, calc(var(--sc-bg-alpha, 0.5) * 0.78)) !important;
}
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="guilds_"],
html[data-sc-per-panel="1"] [class*="guilds_"] {
    background: rgba(0, 0, 0, calc(var(--sc-bg-alpha, 0.5) * 0.82)) !important;
    background-color: rgba(0, 0, 0, calc(var(--sc-bg-alpha, 0.5) * 0.82)) !important;
}
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="sidebarList_"],
html[data-sc-per-panel="1"] [class*="sidebarList_"] {
    background: rgba(0, 0, 0, calc(var(--sc-bg-alpha, 0.5) * 0.88)) !important;
    background-color: rgba(0, 0, 0, calc(var(--sc-bg-alpha, 0.5) * 0.88)) !important;
    border-top-left-radius: 0 !important;
}
html [class*="sidebarList_"] {
    border-top-left-radius: 0 !important;
}
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="base_"] > [class*="content_"] > :not([class*="sidebar_"]):not([class*="guilds_"]),
html[data-sc-per-panel="1"] [class*="base_"] > [class*="content_"] > :not([class*="sidebar_"]):not([class*="guilds_"]) {
    background: rgba(0, 0, 0, var(--sc-bg-alpha, 0.5)) !important;
    background-color: rgba(0, 0, 0, var(--sc-bg-alpha, 0.5)) !important;
}
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="panels_"],
html[data-sc-per-panel="1"] [class*="panels_"] {
    background: transparent !important;
    background-color: transparent !important;
}
html.supercord-glass-mode[data-sc-per-panel="1"] [data-sc-panels-fade="1"],
html[data-sc-per-panel="1"] [data-sc-panels-fade="1"] {
    -webkit-mask-image: linear-gradient(
        to bottom,
        #000 0%,
        #000 calc(100% - var(--sc-panels-overlap, 68px) - 32px),
        transparent calc(100% - var(--sc-panels-overlap, 68px) + 6px),
        transparent 100%
    ) !important;
    mask-image: linear-gradient(
        to bottom,
        #000 0%,
        #000 calc(100% - var(--sc-panels-overlap, 68px) - 32px),
        transparent calc(100% - var(--sc-panels-overlap, 68px) + 6px),
        transparent 100%
    ) !important;
}
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="panels_"] > [class*="container_"]:not([data-testid*="quest"]):not(:has([data-testid*="quest"])):not([class*="quest"]):not([class*="mask_"]),
html[data-sc-per-panel="1"] [class*="panels_"] > [class*="container_"]:not([data-testid*="quest"]):not(:has([data-testid*="quest"])):not([class*="quest"]):not([class*="mask_"]),
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="panels_"] > [class*="activityPanel_"],
html[data-sc-per-panel="1"] [class*="panels_"] > [class*="activityPanel_"],
html.supercord-glass-mode[data-sc-per-panel="1"] [class*="panels_"] > [class*="wrapper_"]:not([data-testid*="quest"]):not(:has([data-testid*="quest"])):has([class*="rtcConnection"]),
html[data-sc-per-panel="1"] [class*="panels_"] > [class*="wrapper_"]:not([data-testid*="quest"]):not(:has([data-testid*="quest"])):has([class*="rtcConnection"]) {
    background: rgba(0, 0, 0, min(0.90, calc(var(--sc-bg-alpha, 0.5) * 1.15))) !important;
    background-color: rgba(0, 0, 0, min(0.90, calc(var(--sc-bg-alpha, 0.5) * 1.15))) !important;
    border-radius: 8px !important;
}
html.supercord-glass-mode[data-sc-per-panel="1"] .supercord-settings-dialog,
html[data-sc-per-panel="1"] .supercord-settings-dialog {
    background: rgba(0, 0, 0, calc(var(--sc-bg-alpha, 0.5) * 0.95)) !important;
    background-color: rgba(0, 0, 0, calc(var(--sc-bg-alpha, 0.5) * 0.95)) !important;
}
`;
    }

    function ensureGlassOverridesLast() {
        if (!bootRealTransparency || movingGlassOverrides) return;
        const head = document.head || document.documentElement;
        if (!head) return;
        let ov = document.getElementById(GLASS_OVERRIDES_STYLE_ID);
        if (!ov) {
            ov = document.createElement("style");
            ov.id = GLASS_OVERRIDES_STYLE_ID;
            // Placed AFTER ClearVision-v7 and any lazy-loaded Discord/Vencord stylesheets.
            ov.textContent = buildGlassOverridesCss();
        }
        if (head.lastElementChild !== ov) {
            movingGlassOverrides = true;
            try {
                head.appendChild(ov);
            } finally {
                movingGlassOverrides = false;
            }
        }
        observeHeadForGlassCascade();
    }

    function observeHeadForGlassCascade() {
        if (!bootRealTransparency) return;
        const head = document.head;
        if (!head) {
            if (!waitForHeadObserver && typeof MutationObserver === "function" && document.documentElement) {
                waitForHeadObserver = new MutationObserver(() => {
                    if (document.head) {
                        waitForHeadObserver.disconnect();
                        waitForHeadObserver = null;
                        ensureGlassOverridesLast();
                    }
                });
                waitForHeadObserver.observe(document.documentElement, { childList: true });
            }
            return;
        }
        if (waitForHeadObserver) {
            waitForHeadObserver.disconnect();
            waitForHeadObserver = null;
        }
        if (headObserver || typeof MutationObserver !== "function") return;
        let headMoveCount = 0;
        let headMoveWindowStart = 0;
        headObserver = new MutationObserver(() => {
            if (movingGlassOverrides || !bootRealTransparency) return;
            const curHead = document.head;
            const ov = document.getElementById(GLASS_OVERRIDES_STYLE_ID);
            if (curHead && ov && curHead.lastElementChild !== ov) {
                const now = Date.now();
                if (now - headMoveWindowStart > 1000) {
                    headMoveWindowStart = now;
                    headMoveCount = 0;
                }
                if (++headMoveCount > 12) return;
                movingGlassOverrides = true;
                try {
                    curHead.appendChild(ov);
                } finally {
                    movingGlassOverrides = false;
                }
            }
        });
        headObserver.observe(head, { childList: true });
        if (!htmlClassObserver) {
            const root = document.documentElement;
            if (root) {
                htmlClassObserver = new MutationObserver(() => {
                    if (!bootRealTransparency) return;
                    if (!root.classList.contains("supercord-glass-mode")) {
                        root.classList.add("supercord-glass-mode");
                    }
                    if (!root.classList.contains("supercord-clearvision-style")) {
                        root.classList.add("supercord-clearvision-style");
                    }
                    const rawAlpha = uiState.window?.bgOpacity;
                    const validAlpha = rawAlpha !== null && rawAlpha !== undefined && rawAlpha !== "" && typeof rawAlpha !== "boolean" && Number.isFinite(Number(rawAlpha));
                    const expectedAlpha = String(Math.min(1, Math.max(0, validAlpha ? Number(rawAlpha) : 0.38)));
                    if (root.style.getPropertyValue("--sc-bg-alpha") !== expectedAlpha) {
                        root.style.setProperty("--sc-bg-alpha", expectedAlpha);
                    }
                    const wantPerPanel = uiState.window?.perPanelOpacity ? "1" : "0";
                    if (root.getAttribute("data-sc-per-panel") !== wantPerPanel) {
                        root.setAttribute("data-sc-per-panel", wantPerPanel);
                    }
                });
                htmlClassObserver.observe(root, { attributes: true, attributeFilter: ["class", "style", "data-sc-per-panel"] });
            }
        }
    }

    function mountClearVisionStyleSync() {
        if (!bootRealTransparency || !clearVisionCssCache) return false;
        if (document.getElementById(CLEARVISION_STYLE_ID)) {
            ensureGlassOverridesLast();
            return true;
        }
        const style = document.createElement("style");
        style.id = CLEARVISION_STYLE_ID;
        style.textContent = clearVisionCssCache;
        const head = document.head || document.documentElement;
        const ov = document.getElementById(GLASS_OVERRIDES_STYLE_ID);
        if (ov && ov.parentElement === head) head.insertBefore(style, ov);
        else head.appendChild(style);
        ensureGlassOverridesLast();
        return true;
    }

    async function syncClearVisionStylesheet(enabled) {
        const existing = document.getElementById(CLEARVISION_STYLE_ID);
        if (!enabled) {
            if (existing) existing.remove();
            const ov = document.getElementById(GLASS_OVERRIDES_STYLE_ID);
            if (ov) ov.remove();
            if (headObserver) {
                headObserver.disconnect();
                headObserver = null;
            }
            if (waitForHeadObserver) {
                waitForHeadObserver.disconnect();
                waitForHeadObserver = null;
            }
            if (htmlClassObserver) {
                htmlClassObserver.disconnect();
                htmlClassObserver = null;
            }
            return;
        }
        // Always apply our override sheet synchronously BEFORE awaiting ClearVision CSS
        ensureGlassOverridesLast();
        if (existing) {
            return;
        }

        // Fast path: ClearVision CSS preloaded synchronously from permanent disk cache.
        if (clearVisionCssCache && mountClearVisionStyleSync()) {
            return;
        }

        if (!clearVisionCssCache) {
            if (clearVisionLoading) return;
            const bridge = getNativeBridge();
            if (!bridge?.getClearVisionCss) return;
            clearVisionLoading = true;
            try {
                const res = await bridge.getClearVisionCss();
                if (res?.ok && typeof res.css === "string" && res.css.length > 1000) {
                    clearVisionCssCache = res.css;
                }
            } catch {} finally {
                clearVisionLoading = false;
            }
        }

        // Guard against boot-time state (NOT toggled pending-restart uiState)
        if (!bootRealTransparency || !clearVisionCssCache) return;
        mountClearVisionStyleSync();
    }

    // Track the boot-time transparency state so toggling Real Transparency doesn't
    // hot-toggle CSS glass over an opaque/acrylic swapchain before restart.
    const bootRealTransparency = Boolean(
        bootstrap.window && typeof bootstrap.window === "object"
            ? (typeof bootstrap.window.realTransparency === "boolean"
                ? bootstrap.window.realTransparency
                : String(bootstrap.window.mode || "off").toLowerCase() !== "off")
            : false
    );

    function syncPanelsFadeMask() {
        try {
            const active = Boolean(bootRealTransparency && uiState.window?.perPanelOpacity);
            const clearAll = () => {
                document.querySelectorAll("[data-sc-panels-fade]").forEach(el => {
                    el.removeAttribute("data-sc-panels-fade");
                    el.style.removeProperty("--sc-panels-overlap");
                });
            };
            if (!active) {
                clearAll();
                if (panelsFadeObserver) {
                    panelsFadeObserver.disconnect();
                    panelsFadeObserver = null;
                }
                observedPanelsEl = null;
                return;
            }

            const panelsEl = document.querySelector('[class*="sidebar_"] [class*="panels_"]') ||
                document.querySelector('[class*="panels_"]');
            if (!panelsEl) {
                clearAll();
                if (panelsFadeObserver && observedPanelsEl) {
                    try { panelsFadeObserver.unobserve(observedPanelsEl); } catch {}
                    observedPanelsEl = null;
                }
                return;
            }

            if (typeof ResizeObserver === "function") {
                if (!panelsFadeObserver) {
                    panelsFadeObserver = new ResizeObserver(() => {
                        if (panelsFadeRaf) return;
                        panelsFadeRaf = true;
                        requestAnimationFrame(() => {
                            panelsFadeRaf = false;
                            syncPanelsFadeMask();
                        });
                    });
                }
                if (observedPanelsEl !== panelsEl) {
                    if (observedPanelsEl) {
                        try { panelsFadeObserver.unobserve(observedPanelsEl); } catch {}
                    }
                    observedPanelsEl = panelsEl;
                    try { panelsFadeObserver.observe(panelsEl); } catch {}
                }
            }

            const pRect = panelsEl.getBoundingClientRect();
            if (pRect.height < 8 || pRect.width < 8) {
                clearAll();
                return;
            }

            const targets = Array.from(document.querySelectorAll('[class*="guilds_"], [class*="sidebarList_"]'));
            const kept = new Set();
            for (const el of targets) {
                if (el.contains(panelsEl)) continue;
                const r = el.getBoundingClientRect();
                const overlap = Math.max(0, Math.round(r.bottom - pRect.top));
                if (overlap > 12 && r.height > overlap + 40) {
                    kept.add(el);
                    if (el.getAttribute("data-sc-panels-fade") !== "1") {
                        el.setAttribute("data-sc-panels-fade", "1");
                    }
                    const nextVal = `${overlap}px`;
                    if (el.style.getPropertyValue("--sc-panels-overlap") !== nextVal) {
                        el.style.setProperty("--sc-panels-overlap", nextVal);
                    }
                }
            }

            document.querySelectorAll("[data-sc-panels-fade]").forEach(el => {
                if (!kept.has(el)) {
                    el.removeAttribute("data-sc-panels-fade");
                    el.style.removeProperty("--sc-panels-overlap");
                }
            });
        } catch {}
    }

    function syncGlassModeClass() {
        try {
            const w = uiState.window || {};
            const useGlass = bootRealTransparency;
            const clampA = (v, fb) => {
                if (v === null || v === undefined || v === "" || typeof v === "boolean") return fb;
                const n = Number(v);
                return Math.min(1, Math.max(0, Number.isFinite(n) ? n : fb));
            };
            const alpha = clampA(w.bgOpacity, 0.38);

            const root = document.documentElement;
            root.classList.toggle("supercord-glass-mode", useGlass);
            root.classList.toggle("supercord-clearvision-style", useGlass);
            root.classList.remove("supercord-blur-mode");
            root.style.setProperty("--sc-bg-alpha", String(alpha));
            root.setAttribute("data-sc-per-panel", (useGlass && w.perPanelOpacity) ? "1" : "0");

            syncPanelsFadeMask();
            void syncClearVisionStylesheet(useGlass);
        } catch {}
    }

    let boundSearchInput = null;
    let rafPending = false;
    let hasFetchedInitialState = false;
    let activeEscHandler = null;
    let activeConfirmEscHandler = null;
    let activeModalPlugin = null;
    let avatarSrc = AUTHOR_AVATAR_URL;
    let avatarFetchStarted = false;
    const previewProbeCache = new Map();
    let superCordTabActive = false;
    let lastWinStatusMsg = "";
    let lastShownToastKey = "";
    let activeToastTimer = null;
    let activeRecTimer = null;
    let lastShownRecKey = "";
    let alertPopoverOpen = false;
    let alertApplyingIds = new Set();
    let alertOutsideHandler = null;
    let alertEscHandler = null;
    let welcomeLaunched = false;

    function tr() {
        return UI_STRINGS[uiState.lang] || UI_STRINGS.es;
    }

    function normKey(s) {
        return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    }

    function getLocalizedCopy(plugin) {
        const remoteI18n = (plugin?.i18n && typeof plugin.i18n === "object" && !Array.isArray(plugin.i18n))
            ? plugin.i18n
            : null;
        if (remoteI18n) {
            const picked = remoteI18n[uiState.lang] ||
                remoteI18n.es ||
                remoteI18n.en ||
                Object.values(remoteI18n).find(v => v && typeof v === "object");
            if (picked && (picked.short || picked.summary || (Array.isArray(picked.advantages) && picked.advantages.length))) {
                const summary = String(picked.summary || picked.short || plugin.description || "Plugin de SuperCord.");
                const short = String(picked.short || picked.summary || plugin.description || "Plugin de SuperCord.");
                return {
                    short,
                    summary,
                    advantages: Array.isArray(picked.advantages) ? picked.advantages.filter(x => typeof x === "string" && x.trim()) : [],
                    disclaimer: typeof picked.disclaimer === "string" && picked.disclaimer.trim() ? picked.disclaimer : null,
                    tech: plugin.description && plugin.description !== summary ? plugin.description : null
                };
            }
        }
        const key = normKey(plugin.id);
        const entry = PLUGIN_COPY[key];
        if (!entry) {
            return {
                short: String(plugin.description || "Plugin de SuperCord."),
                summary: String(plugin.description || "Plugin de SuperCord."),
                advantages: [],
                disclaimer: null,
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

    function ensureCachedAvatar() {
        if (avatarFetchStarted) return;
        const bridge = getNativeBridge();
        if (!bridge?.getAvatar) return;
        avatarFetchStarted = true;
        bridge.getAvatar().then((res) => {
            if (res?.ok && typeof res.dataUrl === "string" && res.dataUrl.startsWith("data:image/")) {
                avatarSrc = res.dataUrl;
                document.querySelectorAll(".supercord-avatar, .supercord-dc-avatar, .supercord-nav-avatar, .sc-welcome-footer-avatar-img, .sc-welcome-intro-avatar").forEach(img => {
                    if (img.getAttribute("src") !== avatarSrc) img.src = avatarSrc;
                });
            }
        }).catch(() => {});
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
        const settingsPage = document.getElementById(SETTINGS_PAGE_ID);

        const candidates = root.querySelectorAll("h1, h2, h3, h4, h5, span, div");
        for (const el of candidates) {
            if (section && section.contains(el)) continue;
            if (settingsPage && settingsPage.contains(el)) continue;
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
        let syncedVencordStore = false;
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
                syncedVencordStore = true;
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
            const t = tr();
            bridge.togglePlugin(plugin.id, nextEnabled).then((res) => {
                if (res && res.ok === false) {
                    if (res.external && (toggledViaDom || syncedVencordStore)) {
                        delete uiState.pluginErrors[plugin.id];
                    } else {
                        uiState.pluginErrors[plugin.id] = res.external ? t.externalToggleWarn : (res.error || t.toggleErr);
                        scheduleSync();
                    }
                } else {
                    if (uiState.pluginErrors[plugin.id]) {
                        delete uiState.pluginErrors[plugin.id];
                        scheduleSync();
                    }
                }
            }).catch((err) => {
                uiState.pluginErrors[plugin.id] = err?.message || t.toggleErr;
                scheduleSync();
            });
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
        try { localStorage.setItem(LANG_STORAGE_KEY, nextLang); } catch {}
        scheduleSync();
        if (activeModalPlugin) {
            const p = activeModalPlugin.plugin;
            const root = activeModalPlugin.pluginsRoot;
            openInfoModal(p, root);
        }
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
            addPath("M20 11a8 8 0 0 0-13.66-5.66L3 8");
            addPath("M3 3v5h5");
            addPath("M4 13a8 8 0 0 0 13.66 5.66L21 16");
            addPath("M16 16h5v5");
        } else if (kind === "spinner") {
            const track = document.createElementNS(svgNS, "circle");
            track.setAttribute("cx", "12");
            track.setAttribute("cy", "12");
            track.setAttribute("r", "8.5");
            track.setAttribute("stroke-opacity", "0.28");
            svg.appendChild(track);
            addPath("M12 3.5a8.5 8.5 0 0 1 8.5 8.5");
        } else if (kind === "check") {
            addPath("M20 6L9 17l-5-5");
        } else if (kind === "arrowRight") {
            addPath("M5 12h14");
            addPath("M13 6l6 6-6 6");
        } else if (kind === "trash") {
            addPath("M3 6h18");
            addPath("M8 6V4h8v2");
            addPath("M19 6l-1 14H6L5 6");
        } else if (kind === "window") {
            const r = document.createElementNS(svgNS, "rect");
            r.setAttribute("x", "3"); r.setAttribute("y", "4");
            r.setAttribute("width", "18"); r.setAttribute("height", "16");
            r.setAttribute("rx", "2.5");
            svg.appendChild(r);
            addPath("M3 9h18");
            addPath("M8 14l2.5-2.5");
            addPath("M12 16l4-4");
        } else if (kind === "alert") {
            addPath("M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z");
            addPath("M12 9v4");
            addPath("M12 17h.01");
        } else if (kind === "play") {
            svg.setAttribute("fill", "currentColor");
            svg.setAttribute("stroke", "none");
            addPath("M8 5.5v13l10-6.5-10-6.5Z");
        }
        return svg;
    }

    function createPluginIconBadge(plugin, variant = "card") {
        const wrap = document.createElement("span");
        wrap.className = variant === "welcome"
            ? "sc-welcome-plugin-icon"
            : (variant === "modal" ? "supercord-plugin-icon-badge supercord-plugin-icon-modal" : "supercord-plugin-icon-badge");

        const makeFallbackSvg = () => {
            const svgNS = "http://www.w3.org/2000/svg";
            const svg = document.createElementNS(svgNS, "svg");
            svg.setAttribute("viewBox", "0 0 24 24");
            svg.setAttribute("width", variant === "modal" ? "20" : "18");
            svg.setAttribute("height", variant === "modal" ? "20" : "18");
            svg.setAttribute("fill", "none");
            svg.setAttribute("stroke", "currentColor");
            svg.setAttribute("stroke-width", "1.85");
            svg.setAttribute("stroke-linecap", "round");
            svg.setAttribute("stroke-linejoin", "round");
            svg.setAttribute("aria-hidden", "true");
            const p1 = document.createElementNS(svgNS, "path");
            p1.setAttribute("d", "M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z");
            const p2 = document.createElementNS(svgNS, "path");
            p2.setAttribute("d", "M12 12 20 7.5M12 12v9M12 12 4 7.5");
            svg.append(p1, p2);
            return svg;
        };

        const rawIcon = typeof plugin?.icon === "string" ? plugin.icon.trim() : "";
        const safeIcon = rawIcon && (/^data:image\/(?:svg\+xml|png|webp|jpeg);base64,/i.test(rawIcon) || /^https:\/\//i.test(rawIcon))
            ? rawIcon
            : null;
        if (safeIcon) {
            const img = document.createElement("img");
            img.className = "supercord-plugin-icon-img";
            img.src = safeIcon;
            img.alt = "";
            img.decoding = "async";
            img.addEventListener("error", () => {
                wrap.innerHTML = "";
                wrap.classList.remove("has-custom-icon");
                wrap.appendChild(makeFallbackSvg());
            });
            wrap.classList.add("has-custom-icon");
            wrap.appendChild(img);
        } else {
            wrap.appendChild(makeFallbackSvg());
        }
        return wrap;
    }

    function attachCardTilt3D(card, maxDeg = 5) {
        if (!card || card.dataset.scTiltBound === "1") return;
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
        card.dataset.scTiltBound = "1";
        card.classList.add("sc-tilt-card");

        const reset = () => {
            card.style.setProperty("--sc-tilt-x", "0deg");
            card.style.setProperty("--sc-tilt-y", "0deg");
            card.style.setProperty("--sc-tilt-z", "0px");
            card.style.setProperty("--sc-tilt-active", "0");
        };

        card.addEventListener("pointermove", (ev) => {
            if (ev.pointerType === "touch") return;
            const r = card.getBoundingClientRect();
            if (!r.width || !r.height) return;
            const nx = Math.max(-1, Math.min(1, ((ev.clientX - r.left) / r.width) * 2 - 1));
            const ny = Math.max(-1, Math.min(1, ((ev.clientY - r.top) / r.height) * 2 - 1));
            card.style.setProperty("--sc-tilt-x", `${(-ny * maxDeg).toFixed(2)}deg`);
            card.style.setProperty("--sc-tilt-y", `${(nx * maxDeg).toFixed(2)}deg`);
            card.style.setProperty("--sc-tilt-z", "10px");
            card.style.setProperty("--sc-glare-x", `${(((ev.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
            card.style.setProperty("--sc-glare-y", `${(((ev.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
            card.style.setProperty("--sc-tilt-active", "1");
        }, { passive: true });
        card.addEventListener("pointerleave", reset, { passive: true });
        card.addEventListener("pointercancel", reset, { passive: true });
    }

    let homeIconUidCounter = 0;

    function createHomeIconSvg(style, animated, size = 48) {
        const s = HOME_ICON_STYLES.includes(style) ? style : "water";
        const uid = `schi-${s}-${++homeIconUidCounter}`;
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 48 48");
        svg.setAttribute("width", String(size));
        svg.setAttribute("height", String(size));
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("class", `${HOME_ICON_LAYER_CLASS} sc-hi-style-${s}${animated ? " is-animated" : ""}`);

        const el = (tag, attrs = {}, parent = svg) => {
            const node = document.createElementNS(svgNS, tag);
            for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
            if (parent) parent.appendChild(node);
            return node;
        };

        const defs = el("defs");
        const bgGrad = el("linearGradient", { id: `${uid}-bg`, x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, defs);
        const fgGrad = el("linearGradient", { id: `${uid}-fg`, x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, defs);
        const sheenGrad = el("linearGradient", { id: `${uid}-sh`, x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, defs);

        const palettes = {
            water: {
                bg: [["0%", "#0a4c86", 0.72], ["55%", "#073461", 0.78], ["100%", "#041c3c", 0.85]],
                fg: [["0%", "#e6f9ff", 0.96], ["52%", "#7dd3fc", 0.88], ["100%", "#0ea5e9", 0.94]],
                stroke: "#bae6fd",
                strokeOp: 0.45
            },
            gold: {
                bg: [["0%", "#3b2608", 0.96], ["55%", "#1f1406", 0.98], ["100%", "#120c04", 0.99]],
                fg: [["0%", "#fff6cc", 1], ["40%", "#f5c451", 1], ["78%", "#c98b1a", 1], ["100%", "#fde68a", 1]],
                stroke: "#fde68a",
                strokeOp: 0.55
            },
            darkmagic: {
                bg: [["0%", "#1d0f33", 0.97], ["55%", "#0f071f", 0.98], ["100%", "#090412", 1]],
                fg: [["0%", "#f0abfc", 0.98], ["45%", "#a855f7", 0.96], ["100%", "#6d28d9", 0.98]],
                stroke: "#c084fc",
                strokeOp: 0.6
            },
            crystal: {
                bg: [["0%", "#dbeafe", 0.34], ["50%", "#93c5fd", 0.22], ["100%", "#1e3a8a", 0.42]],
                fg: [["0%", "#ffffff", 0.96], ["50%", "#dbeafe", 0.86], ["100%", "#93c5fd", 0.9]],
                stroke: "#f0f9ff",
                strokeOp: 0.62
            },
            ocean: {
                bg: [["0%", "#062c56", 0.96], ["55%", "#031a38", 0.98], ["100%", "#020e24", 1]],
                fg: [["0%", "#99f6e4", 0.96], ["52%", "#22d3ee", 0.94], ["100%", "#2563eb", 0.96]],
                stroke: "#22d3ee",
                strokeOp: 0.55
            }
        };
        const pal = palettes[s];
        for (const [offset, color, opacity] of pal.bg) {
            el("stop", { offset, "stop-color": color, "stop-opacity": opacity }, bgGrad);
        }
        for (const [offset, color, opacity] of pal.fg) {
            el("stop", { offset, "stop-color": color, "stop-opacity": opacity }, fgGrad);
        }
        el("stop", { offset: "0%", "stop-color": "#ffffff", "stop-opacity": "0" }, sheenGrad);
        el("stop", { offset: "48%", "stop-color": "#ffffff", "stop-opacity": "0.52" }, sheenGrad);
        el("stop", { offset: "100%", "stop-color": "#ffffff", "stop-opacity": "0" }, sheenGrad);

        const tileClip = el("clipPath", { id: `${uid}-clip` }, defs);
        el("rect", { x: "0", y: "0", width: "48", height: "48", rx: "14" }, tileClip);

        // Tile background
        el("rect", { x: "0.75", y: "0.75", width: "46.5", height: "46.5", rx: "13.5", fill: `url(#${uid}-bg)`, style: `fill: url(#${uid}-bg);`, stroke: pal.stroke, "stroke-opacity": pal.strokeOp, "stroke-width": "1.2" });

        // Inner clipped decorations (water wave / crystal facets / dark magic halo)
        const bgGroup = el("g", { "clip-path": `url(#${uid}-clip)` });
        if (s === "water" || s === "ocean") {
            el("ellipse", { cx: "16", cy: "8", rx: "20", ry: "10", fill: "#e0f2fe", opacity: s === "water" ? "0.26" : "0.14" }, bgGroup);
            el("path", {
                class: "sc-hi-wave",
                d: "M-12 31 Q 0 26 12 31 T 36 31 T 60 31 T 84 31 V 52 H -12 Z",
                fill: s === "water" ? "rgba(56,189,248,0.42)" : "rgba(34,211,238,0.28)"
            }, bgGroup);
        } else if (s === "darkmagic") {
            el("circle", { class: "sc-hi-aura", cx: "24", cy: "24", r: "18", fill: "rgba(168,85,247,0.22)" }, bgGroup);
        } else if (s === "crystal") {
            el("polygon", { points: "0,0 26,0 12,48 0,48", fill: "rgba(255,255,255,0.16)" }, bgGroup);
            el("polygon", { points: "30,0 48,0 48,22 22,48", fill: "rgba(186,230,253,0.14)" }, bgGroup);
        } else if (s === "gold") {
            el("ellipse", { cx: "24", cy: "10", rx: "22", ry: "12", fill: "rgba(253,230,138,0.2)" }, bgGroup);
        }

        // Stylized Discord/SuperCord emblem silhouette
        const glyphG = el("g", { transform: "translate(9 11.5) scale(1.25)", class: "sc-hi-emblem" });
        el("path", {
            fill: `url(#${uid}-fg)`,
            style: `fill: url(#${uid}-fg);`,
            d: "M19.73 4.87a18.2 18.2 0 0 0-4.6-1.44c-.21.4-.4.8-.58 1.21-1.69-.25-3.4-.25-5.1 0-.18-.41-.37-.82-.59-1.2-1.6.27-3.14.75-4.6 1.43A19.04 19.04 0 0 0 .96 17.7a18.43 18.43 0 0 0 5.63 2.87c.46-.62.86-1.28 1.2-1.98-.65-.25-1.29-.55-1.9-.92.17-.12.32-.24.47-.37 3.58 1.7 7.7 1.7 11.28 0l.46.37c-.6.36-1.25.67-1.9.92.35.7.75 1.35 1.2 1.98 2.03-.63 3.94-1.6 5.64-2.87.47-4.87-.78-9.09-3.3-12.83ZM8.3 15.12c-1.1 0-2-1.02-2-2.27 0-1.24.88-2.26 2-2.26s2.02 1.02 2 2.26c0 1.25-.89 2.27-2 2.27Zm7.4 0c-1.1 0-2-1.02-2-2.27 0-1.24.88-2.26 2-2.26s2.02 1.02 2 2.26c0 1.25-.88 2.27-2 2.27Z"
        }, glyphG);

        // Moving specular sheen (used by animated gold, crystal, water)
        if (s === "gold" || s === "crystal" || s === "water") {
            el("rect", { class: "sc-hi-sheen", x: "-26", y: "-10", width: "18", height: "68", transform: "rotate(22 24 24)", fill: `url(#${uid}-sh)` }, bgGroup);
        }

        // Animated sparkle / bubble / arcane accents
        const fxGroup = el("g", { class: "sc-hi-fx" });
        if (s === "gold") {
            const star = (cx, cy, r, cls) => {
                el("path", {
                    class: cls,
                    fill: "#fffbe6",
                    d: `M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r} Z`
                }, fxGroup);
            };
            star(11, 11, 4.2, "sc-hi-spark s1");
            star(37, 13, 3.2, "sc-hi-spark s2");
            star(35, 36, 3.6, "sc-hi-spark s3");
        } else if (s === "darkmagic") {
            el("circle", { class: "sc-hi-spark s1", cx: "11", cy: "14", r: "2", fill: "#f0abfc" }, fxGroup);
            el("circle", { class: "sc-hi-spark s2", cx: "38", cy: "12", r: "1.7", fill: "#c084fc" }, fxGroup);
            el("circle", { class: "sc-hi-spark s3", cx: "36", cy: "37", r: "2.1", fill: "#e879f9" }, fxGroup);
        } else if (s === "water" || s === "ocean") {
            el("circle", { class: "sc-hi-bubble b1", cx: "13", cy: "36", r: "2", fill: "none", stroke: "#e0f2fe", "stroke-width": "1.1" }, fxGroup);
            el("circle", { class: "sc-hi-bubble b2", cx: "35", cy: "32", r: "1.5", fill: "none", stroke: "#bae6fd", "stroke-width": "1" }, fxGroup);
            el("circle", { class: "sc-hi-bubble b3", cx: "27", cy: "13", r: "1.2", fill: "#e0f2fe", opacity: "0.85" }, fxGroup);
        }

        // Top gloss rim
        el("path", { d: "M10 1.8 H38 C42.8 1.8 46.2 5.2 46.2 10 V14 C36 8.5 12 8.5 1.8 14 V10 C1.8 5.2 5.2 1.8 10 1.8 Z", fill: "rgba(255,255,255,0.12)" }, bgGroup);

        return svg;
    }

    function findDiscordHomeIconHost() {
        const byListId = document.querySelector('[data-list-item-id="guildsnav___home"]');
        if (byListId) {
            const cw = byListId.querySelector('[class*="childWrapper_"]') || byListId;
            return cw;
        }
        const byHref = document.querySelector('nav[class*="guilds_"] a[href="/channels/@me"], [class*="guilds_"] a[href="/channels/@me"]');
        if (byHref) {
            return byHref.querySelector('[class*="childWrapper_"]') || byHref;
        }
        const byTutorial = document.querySelector('[class*="tutorialContainer_"] [class*="childWrapper_"]');
        if (byTutorial) return byTutorial;
        return null;
    }

    function syncHomeIcon() {
        const enabled = Boolean(uiState.window?.homeIconEnabled);
        const style = HOME_ICON_STYLES.includes(uiState.window?.homeIconStyle) ? uiState.window.homeIconStyle : "water";
        const animated = Boolean(uiState.window?.homeIconAnimate);

        const existingLayers = document.querySelectorAll(`.${HOME_ICON_LAYER_CLASS}:not(.sc-hi-preview)`);
        if (!enabled) {
            existingLayers.forEach(n => n.remove());
            document.querySelectorAll(`.${HOME_ICON_HOST_CLASS}`).forEach(host => {
                host.classList.remove(HOME_ICON_HOST_CLASS);
                delete host.dataset.scHomeStyle;
                delete host.dataset.scHomeAnimate;
            });
            return;
        }

        const host = findDiscordHomeIconHost();
        if (!host) return;
        const curLayer = host.querySelector(`.${HOME_ICON_LAYER_CLASS}:not(.sc-hi-preview)`);
        if (
            curLayer &&
            host.classList.contains(HOME_ICON_HOST_CLASS) &&
            host.dataset.scHomeStyle === style &&
            host.dataset.scHomeAnimate === (animated ? "1" : "0")
        ) {
            return;
        }
        existingLayers.forEach(n => n.remove());
        host.classList.add(HOME_ICON_HOST_CLASS);
        host.dataset.scHomeStyle = style;
        host.dataset.scHomeAnimate = animated ? "1" : "0";
        host.appendChild(createHomeIconSvg(style, animated, 48));
    }

    function closeConfirmModal() {
        if (activeConfirmEscHandler) {
            window.removeEventListener("keydown", activeConfirmEscHandler, true);
            activeConfirmEscHandler = null;
        }
        const existing = document.getElementById(CONFIRM_MODAL_ID);
        if (existing) existing.remove();
    }

    function openConfirmModal({ title, message, confirmText, cancelText, danger = false, onConfirm }) {
        closeConfirmModal();
        const t = tr();

        const backdrop = document.createElement("div");
        backdrop.id = CONFIRM_MODAL_ID;
        backdrop.className = "supercord-modal-backdrop";
        backdrop.style.zIndex = "10020";
        backdrop.addEventListener("click", (ev) => {
            if (ev.target === backdrop) closeConfirmModal();
        });

        const modal = document.createElement("div");
        modal.className = "supercord-modal supercord-confirm-modal";
        modal.setAttribute("role", "alertdialog");
        modal.setAttribute("aria-modal", "true");

        const header = document.createElement("div");
        header.className = "supercord-modal-header";
        const hTitle = document.createElement("h2");
        hTitle.className = "supercord-modal-title";
        hTitle.textContent = title || t.confirmUninstallTitle;
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "supercord-close-btn";
        closeBtn.textContent = "×";
        closeBtn.title = t.closeTip;
        closeBtn.addEventListener("click", closeConfirmModal);
        header.append(hTitle, closeBtn);

        const body = document.createElement("div");
        body.className = "supercord-confirm-body";
        body.textContent = message;

        const actions = document.createElement("div");
        actions.className = "supercord-confirm-actions";
        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "supercord-dc-btn";
        cancelBtn.textContent = cancelText || t.cancelBtn;
        cancelBtn.addEventListener("click", closeConfirmModal);

        const okBtn = document.createElement("button");
        okBtn.type = "button";
        okBtn.className = danger ? "supercord-dc-btn supercord-dc-btn-danger" : "supercord-dc-btn supercord-dc-btn-primary";
        okBtn.textContent = confirmText || t.confirmBtn;
        okBtn.addEventListener("click", async () => {
            closeConfirmModal();
            if (typeof onConfirm === "function") await onConfirm();
        });

        actions.append(cancelBtn, okBtn);
        modal.append(header, body, actions);
        backdrop.appendChild(modal);
        document.body.appendChild(backdrop);

        activeConfirmEscHandler = (ev) => {
            if (ev.key === "Escape") {
                ev.stopPropagation();
                closeConfirmModal();
            }
        };
        window.addEventListener("keydown", activeConfirmEscHandler, true);
        cancelBtn.focus?.();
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
        const modalIcon = createPluginIconBadge(plugin, "modal");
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
        tg.append(modalIcon, title, badge);

        const hActions = document.createElement("div");
        hActions.className = "supercord-modal-actions";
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

        // Only render looping remote demo.webm BELOW the description if it exists (HTTPS only).
        // Probed lazily when opening the modal to avoid unnecessary HEAD requests during discovery.
        const mountPreviewVideo = (url) => {
            if (!url || !/^https:\/\//i.test(url)) return;
            if (body.querySelector(".supercord-preview-wrap")) return;
            const previewWrap = document.createElement("div");
            previewWrap.className = "supercord-preview-wrap";
            const video = document.createElement("video");
            video.className = "supercord-preview-media";
            video.src = url;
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
            if (desc.nextSibling) body.insertBefore(previewWrap, desc.nextSibling);
            else body.appendChild(previewWrap);
        };

        const knownPreview = plugin.previewUrl || previewProbeCache.get(plugin.id) || null;
        if (knownPreview) {
            mountPreviewVideo(knownPreview);
        } else if (!previewProbeCache.has(plugin.id) && plugin.fullName && getNativeBridge()?.getPluginPreview) {
            getNativeBridge().getPluginPreview(plugin.id).then((res) => {
                const url = (res?.ok && typeof res.previewUrl === "string" && /^https:\/\//i.test(res.previewUrl))
                    ? res.previewUrl
                    : null;
                previewProbeCache.set(plugin.id, url);
                plugin.previewUrl = url;
                if (url && activeModalPlugin?.plugin?.id === plugin.id && backdrop.isConnected) {
                    mountPreviewVideo(url);
                }
            }).catch(() => {});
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
            delBtn.addEventListener("click", () => {
                openConfirmModal({
                    title: t.confirmUninstallTitle,
                    message: t.confirmUninstall(plugin.name || plugin.id),
                    confirmText: t.confirmBtn,
                    cancelText: t.cancelBtn,
                    danger: true,
                    onConfirm: async () => {
                        await runPluginAction(plugin.id, "uninstall");
                        closeInfoModal();
                    }
                });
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
            if (ev.key === "Escape" && !document.getElementById(CONFIRM_MODAL_ID)) closeInfoModal();
        };
        window.addEventListener("keydown", activeEscHandler);
    }

    function createPluginCardElement(plugin, pluginsRoot) {
        const t = tr();
        const copy = getLocalizedCopy(plugin);
        const card = document.createElement("div");
        card.className = "supercord-card" + (plugin.installed ? "" : " supercord-card-uninstalled");
        card.dataset.pluginId = plugin.id;
        card.title = t.cardTip;

        const top = document.createElement("div");
        top.className = "supercord-card-top";

        const titleWrap = document.createElement("div");
        titleWrap.className = "supercord-card-title-wrap";

        const iconBadge = createPluginIconBadge(plugin, "card");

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

        titleWrap.append(iconBadge, nameEl, badge);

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
                updBtn.appendChild(createSvgIcon(busyAction === "update" ? "spinner" : "update"));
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
                openConfirmModal({
                    title: t.confirmUninstallTitle,
                    message: t.confirmUninstall(plugin.name || plugin.id),
                    confirmText: t.confirmBtn,
                    cancelText: t.cancelBtn,
                    danger: true,
                    onConfirm: () => runPluginAction(plugin.id, "uninstall")
                });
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
            instBtn.appendChild(createSvgIcon(busyAction === "install" ? "spinner" : "download"));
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

        attachCardTilt3D(card, 4.5);
        return card;
    }

    function navigateToPluginsTab(sidebarPair) {
        const pair = findSettingsSidebarPair() || sidebarPair;
        closeSuperCordSettingsTab();
        if (pair?.pluginsTab) {
            dispatchClick(pair.pluginsTab);
            return;
        }
        const tabs = document.querySelectorAll('[role="tab"], nav [class*="item_"], [class*="side_"] [class*="item_"], button');
        for (const el of tabs) {
            if (el.id === NAV_ITEM_ID || el.closest(`#${SETTINGS_PAGE_ID}`) || el.closest(`#${SECTION_ID}`)) continue;
            if (String(el.textContent || "").trim() === "Plugins") {
                dispatchClick(el);
                return;
            }
        }
    }

    function renderSettingsPluginsPreview(container, sidebarPair) {
        if (!container) return;
        const t = tr();
        const pluginsKey = [
            uiState.lang,
            getNativeBridge() ? "br1" : "br0",
            ...uiState.plugins.map(p => [
                p.id,
                p.name || "",
                p.installed ? 1 : 0,
                p.installedVersion || "",
                p.latestVersion || "",
                p.hasUpdate ? 1 : 0,
                isPluginEnabledNative(p) ? 1 : 0,
                uiState.busyPlugins[p.id] || "",
                uiState.pluginErrors[p.id] || "",
                p.lastError || "",
                p.pagesUrl || p.url || "",
                p.previewUrl || ""
            ].join(":"))
        ].join("|");
        if (container.dataset.scPluginsKey === pluginsKey && container.childElementCount > 0) {
            return;
        }
        container.dataset.scPluginsKey = pluginsKey;
        container.innerHTML = "";

        const head = document.createElement("div");
        head.className = "supercord-dc-section-head";
        const pTitle = document.createElement("h2");
        pTitle.className = "supercord-dc-section-title";
        pTitle.textContent = t.settingsPluginsTitle;
        const installedCount = uiState.plugins.filter(p => p.installed).length;
        const updatesCount = uiState.plugins.filter(p => p.hasUpdate).length;
        const pMeta = document.createElement("span");
        pMeta.className = "supercord-meta";
        pMeta.textContent = t.installed(installedCount) +
            (updatesCount > 0 ? ` · ${t.updates(updatesCount)}` : "");
        head.append(pTitle, pMeta);
        container.appendChild(head);

        if (!uiState.plugins.length) {
            const empty = document.createElement("div");
            empty.className = "supercord-empty";
            empty.textContent = t.emptyNone;
            container.appendChild(empty);
            return;
        }

        const grid = document.createElement("div");
        grid.className = "supercord-grid";
        const hasMore = uiState.plugins.length > SETTINGS_MAX_PREVIEW_PLUGINS;
        const shown = hasMore ? uiState.plugins.slice(0, SETTINGS_MAX_PREVIEW_PLUGINS) : uiState.plugins;

        for (const plugin of shown) {
            grid.appendChild(createPluginCardElement(plugin, null));
        }

        if (hasMore) {
            const remaining = uiState.plugins.length - SETTINGS_MAX_PREVIEW_PLUGINS;
            const moreCard = document.createElement("button");
            moreCard.type = "button";
            moreCard.className = "supercord-card supercord-card-more";
            moreCard.setAttribute("aria-label", t.settingsViewAllPlugins);

            const mainRow = document.createElement("span");
            mainRow.className = "supercord-card-more-main";
            const label = document.createElement("span");
            label.textContent = t.settingsViewAllPlugins;
            mainRow.append(label, createSvgIcon("arrowRight"));

            const sub = document.createElement("span");
            sub.className = "supercord-card-more-sub";
            sub.textContent = t.settingsMorePluginsCount(remaining);

            moreCard.append(mainRow, sub);
            moreCard.addEventListener("click", () => navigateToPluginsTab(sidebarPair));
            grid.appendChild(moreCard);
        }

        container.appendChild(grid);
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
        avatar.src = avatarSrc;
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

        const githubBtn = document.createElement("button");
        githubBtn.type = "button";
        githubBtn.className = "supercord-icon-btn supercord-icon-btn-bordered";
        githubBtn.style.width = "26px";
        githubBtn.style.height = "26px";
        githubBtn.title = t.supercordPagesTip;
        githubBtn.setAttribute("aria-label", t.supercordPagesTip);
        githubBtn.appendChild(createSvgIcon("github"));
        githubBtn.addEventListener("click", () => {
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

        right.append(githubBtn, checkBtn);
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
            grid.appendChild(createPluginCardElement(plugin, pluginsRoot));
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
        const rec = document.getElementById(REC_NOTICE_ID);
        if (rec) rec.classList.remove("supercord-rec-notice-stacked");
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
        const toastIconKind = mode === "updating"
            ? "spinner"
            : mode === "restart"
                ? "check"
                : mode === "error"
                    ? "alert"
                    : "update";
        iconWrap.className = "supercord-toast-icon" + (mode === "updating" ? " supercord-spin" : "");
        iconWrap.appendChild(createSvgIcon(toastIconKind));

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
                        const baseErr = Array.isArray(res?.errors) && res.errors.length
                            ? res.errors.join(" · ")
                            : "Update failed";
                        const hasPartial = Boolean(res?.updatedPlugins?.length || res?.updatedSelf || res?.pendingRestart);
                        const errMsg = hasPartial ? `${baseErr} — ${t.toastPartialRestartNote}` : baseErr;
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
        const recAfter = document.getElementById(REC_NOTICE_ID);
        if (recAfter) recAfter.classList.add("supercord-rec-notice-stacked");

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
        const t = tr();
        const outdatedPlugins = uiState.plugins.filter(p => p.hasUpdate);
        const selfUpd = Boolean(uiState.selfUpdate?.hasUpdate);
        const total = outdatedPlugins.length + (selfUpd ? 1 : 0);

        if (Array.isArray(uiState.lastUpdateErrors) && uiState.lastUpdateErrors.length > 0) {
            const baseErr = uiState.lastUpdateErrors.join(" · ");
            const errText = uiState.pendingRestart ? `${baseErr} — ${t.toastPartialRestartNote}` : baseErr;
            const key = `err:${errText}:${uiState.pendingRestart ? 1 : 0}`;
            if (forceShow || key !== lastShownToastKey) {
                lastShownToastKey = key;
                showUpdateToast({ mode: "error", errorText: errText });
            }
            return;
        }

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
            const alertId = `updates:${selfUpd ? uiState.selfUpdate.latestVersion : ""}:${outdatedPlugins.map(p => `${p.id}@${p.latestVersion}`).join(",")}`;
            if (!forceShow && readDismissedAlerts().includes(alertId)) return;
            if (forceShow || key !== lastShownToastKey) {
                lastShownToastKey = key;
                showUpdateToast({ mode: "available", count: total });
            }
        }
    }

    let dismissedAlertsCache = null;

    function readDismissedAlerts() {
        if (dismissedAlertsCache) return dismissedAlertsCache;
        try {
            const raw = localStorage.getItem(DISMISSED_ALERTS_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            dismissedAlertsCache = Array.isArray(arr) ? arr.filter(x => typeof x === "string") : [];
            return dismissedAlertsCache;
        } catch {
            dismissedAlertsCache = [];
            return dismissedAlertsCache;
        }
    }

    function writeDismissedAlerts(ids) {
        try {
            const uniq = Array.from(new Set(ids.filter(x => typeof x === "string"))).slice(-30);
            dismissedAlertsCache = uniq;
            localStorage.setItem(DISMISSED_ALERTS_KEY, JSON.stringify(uniq));
        } catch {}
    }

    function removeDismissedAlert(id) {
        const cur = readDismissedAlerts();
        if (!cur.includes(id)) return;
        writeDismissedAlerts(cur.filter(x => x !== id));
    }

    function getRecommendedActions() {
        const t = tr();
        const actions = [];

        if (uiState.vencordTransparent) {
            actions.push({
                id: "use-supercord-transparency",
                kind: "rec",
                title: t.recUseSuperCordTrans,
                apply: async () => {
                    const bridge = getNativeBridge();
                    if (!bridge?.setWindowConfig) return;
                    const res = await bridge.setWindowConfig({ fixVencordTransparency: true, realTransparency: true });
                    if (res?.state) applyRemoteState(res.state, { applyWindow: true });
                    if (res?.ok === false) {
                        throw new Error(res.error || "Failed to update transparency setting");
                    }
                    removeDismissedAlert("use-supercord-transparency");
                    await bridge.restartDiscord?.();
                }
            });
        }

        if (uiState.safeModeActive) {
            actions.push({
                id: "exit-safe-mode",
                kind: "rec",
                title: t.recExitSafeMode,
                apply: async () => {
                    const bridge = getNativeBridge();
                    if (!bridge) return;
                    await bridge.clearSafeMode?.();
                    removeDismissedAlert("exit-safe-mode");
                    await bridge.restartDiscord?.();
                }
            });
        }

        const outdatedPlugins = uiState.plugins.filter(p => p.hasUpdate);
        const selfUpd = Boolean(uiState.selfUpdate?.hasUpdate);
        const totalUpd = outdatedPlugins.length + (selfUpd ? 1 : 0);
        if (totalUpd > 0) {
            const key = `updates:${selfUpd ? uiState.selfUpdate.latestVersion : ""}:${outdatedPlugins.map(p => `${p.id}@${p.latestVersion}`).join(",")}`;
            actions.push({
                id: key,
                kind: "update",
                title: t.recUpdatesAvail(totalUpd),
                apply: async () => {
                    const bridge = getNativeBridge();
                    if (!bridge?.updateAll || uiState.updatingAll) return;
                    uiState.updatingAll = true;
                    try {
                        const res = await bridge.updateAll();
                        if (res?.state) applyRemoteState(res.state);
                        if (res?.ok) {
                            await bridge.restartDiscord?.();
                        } else {
                            const errMsg = Array.isArray(res?.errors) && res.errors.length
                                ? res.errors.join(" · ")
                                : "Update failed";
                            showUpdateToast({ mode: "error", errorText: errMsg });
                        }
                    } finally {
                        uiState.updatingAll = false;
                    }
                }
            });
        }

        return actions;
    }

    function getActiveUndismissedAlerts() {
        const dismissed = new Set(readDismissedAlerts());
        return getRecommendedActions().filter(a => !dismissed.has(a.id));
    }

    function dismissAllCurrentAlerts() {
        const dismissed = new Set(readDismissedAlerts());
        for (const a of getRecommendedActions()) {
            dismissed.add(a.id);
        }
        writeDismissedAlerts(Array.from(dismissed));
        closeAlertPopover();
        dismissRecNotice();
        syncTopBarAlert();
    }

    function dismissRecNotice() {
        if (activeRecTimer) {
            clearTimeout(activeRecTimer);
            activeRecTimer = null;
        }
        const el = document.getElementById(REC_NOTICE_ID);
        if (el) el.remove();
    }

    function showRecNotice(action) {
        dismissRecNotice();
        if (!document.body || !action) return;
        const t = tr();

        const notice = document.createElement("div");
        notice.id = REC_NOTICE_ID;
        notice.className = "supercord-rec-notice";
        if (document.getElementById(TOAST_ID)) {
            notice.classList.add("supercord-rec-notice-stacked");
        }
        notice.setAttribute("role", "status");

        const icon = document.createElement("span");
        icon.className = "supercord-rec-notice-icon";
        icon.appendChild(createSvgIcon("alert"));

        const titleEl = document.createElement("span");
        titleEl.className = "supercord-rec-notice-title";
        titleEl.textContent = action.title;

        const applyBtn = document.createElement("button");
        applyBtn.type = "button";
        applyBtn.className = "supercord-alert-apply-btn";
        applyBtn.textContent = t.alertApplyBtn;
        applyBtn.addEventListener("click", async (ev) => {
            ev.stopPropagation();
            if (alertApplyingIds.has(action.id)) return;
            alertApplyingIds.add(action.id);
            applyBtn.disabled = true;
            applyBtn.textContent = t.alertApplyingBtn;
            try {
                await action.apply();
            } catch (err) {
                showUpdateToast({ mode: "error", errorText: err?.message || String(err) });
            } finally {
                alertApplyingIds.delete(action.id);
                dismissRecNotice();
                syncTopBarAlert();
            }
        });

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "supercord-rec-notice-close";
        closeBtn.textContent = "×";
        closeBtn.title = t.closeTip;
        closeBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            dismissRecNotice();
        });

        const progressBar = document.createElement("div");
        progressBar.className = "supercord-rec-notice-progress";
        progressBar.style.animationDuration = `${TOAST_DURATION_MS}ms`;

        notice.append(icon, titleEl, applyBtn, closeBtn, progressBar);
        document.body.appendChild(notice);

        let remaining = TOAST_DURATION_MS;
        let startedAt = Date.now();
        const scheduleDismiss = () => {
            if (activeRecTimer) clearTimeout(activeRecTimer);
            startedAt = Date.now();
            activeRecTimer = setTimeout(dismissRecNotice, remaining);
        };
        notice.addEventListener("mouseenter", () => {
            if (activeRecTimer) {
                clearTimeout(activeRecTimer);
                activeRecTimer = null;
                remaining = Math.max(800, remaining - (Date.now() - startedAt));
            }
            progressBar.style.animationPlayState = "paused";
        });
        notice.addEventListener("mouseleave", () => {
            progressBar.style.animationPlayState = "running";
            scheduleDismiss();
        });
        scheduleDismiss();
    }

    function maybeShowRecNotice() {
        const recs = getActiveUndismissedAlerts().filter(a => a.kind === "rec");
        if (!recs.length) {
            lastShownRecKey = "";
            return;
        }
        const key = recs.map(a => a.id).join("|");
        if (key === lastShownRecKey) return;
        lastShownRecKey = key;
        showRecNotice(recs[0]);
    }

    function closeAlertPopover() {
        alertPopoverOpen = false;
        const pop = document.getElementById(ALERT_POPOVER_ID);
        if (pop) pop.remove();
        if (alertOutsideHandler) {
            document.removeEventListener("mousedown", alertOutsideHandler, true);
            alertOutsideHandler = null;
        }
        if (alertEscHandler) {
            window.removeEventListener("keydown", alertEscHandler);
            alertEscHandler = null;
        }
    }

    function renderAlertPopover(anchorWrap) {
        const old = document.getElementById(ALERT_POPOVER_ID);
        if (old) old.remove();
        if (!alertPopoverOpen || !anchorWrap) return;

        const alerts = getActiveUndismissedAlerts();
        if (!alerts.length) {
            closeAlertPopover();
            return;
        }
        const t = tr();
        const pop = document.createElement("div");
        pop.id = ALERT_POPOVER_ID;
        pop.className = "supercord-alert-popover";
        pop.setAttribute("role", "menu");

        const rect = anchorWrap.getBoundingClientRect();
        pop.style.top = `${Math.round(rect.bottom + 6)}px`;
        pop.style.right = `${Math.max(8, Math.round(window.innerWidth - rect.right))}px`;

        for (const a of alerts) {
            const row = document.createElement("div");
            row.className = "supercord-alert-row";

            const lbl = document.createElement("span");
            lbl.className = "supercord-alert-row-title";
            lbl.textContent = a.title;

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "supercord-alert-apply-btn";
            const busy = alertApplyingIds.has(a.id);
            btn.disabled = busy;
            btn.textContent = busy ? t.alertApplyingBtn : t.alertApplyBtn;
            btn.addEventListener("click", async (ev) => {
                ev.stopPropagation();
                if (alertApplyingIds.has(a.id)) return;
                alertApplyingIds.add(a.id);
                btn.disabled = true;
                btn.textContent = t.alertApplyingBtn;
                try {
                    await a.apply();
                } catch (err) {
                    showUpdateToast({ mode: "error", errorText: err?.message || String(err) });
                } finally {
                    alertApplyingIds.delete(a.id);
                    syncTopBarAlert();
                }
            });

            row.append(lbl, btn);
            pop.appendChild(row);
        }

        document.body.appendChild(pop);

        if (!alertOutsideHandler) {
            alertOutsideHandler = (ev) => {
                const target = ev.target;
                if (!target) return;
                if (target.closest?.(`#${ALERT_POPOVER_ID}`) || target.closest?.(`#${ALERT_BTN_ID}`)) return;
                closeAlertPopover();
            };
            document.addEventListener("mousedown", alertOutsideHandler, true);
        }
        if (!alertEscHandler) {
            alertEscHandler = (ev) => {
                if (ev.key === "Escape") closeAlertPopover();
            };
            window.addEventListener("keydown", alertEscHandler);
        }
    }

    function syncTopBarAlert() {
        const alerts = getActiveUndismissedAlerts();
        let wrap = document.getElementById(ALERT_BTN_ID);
        if (!alerts.length) {
            if (wrap) wrap.remove();
            closeAlertPopover();
            return;
        }

        const trailing = document.querySelector('[class*="base_"] > [class*="bar_"] [class*="trailing_"]') ||
            document.querySelector('[class*="titleBar_"] [class*="trailing_"]');
        const targetHost = trailing || document.body;
        const isTrailing = Boolean(trailing);
        const t = tr();

        if (!wrap) {
            wrap = document.createElement("div");
            wrap.id = ALERT_BTN_ID;
            wrap.className = "supercord-alert-wrap";

            const mainBtn = document.createElement("button");
            mainBtn.type = "button";
            mainBtn.className = "supercord-alert-btn";
            mainBtn.title = t.alertTip;
            mainBtn.setAttribute("aria-label", t.alertTip);
            mainBtn.appendChild(createSvgIcon("alert"));
            mainBtn.addEventListener("click", (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                alertPopoverOpen = !alertPopoverOpen;
                if (alertPopoverOpen) renderAlertPopover(wrap);
                else closeAlertPopover();
            });

            const closeX = document.createElement("button");
            closeX.type = "button";
            closeX.className = "supercord-alert-x";
            closeX.textContent = "×";
            closeX.title = t.alertDismissTip;
            closeX.setAttribute("aria-label", t.alertDismissTip);
            closeX.addEventListener("click", (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                dismissAllCurrentAlerts();
            });

            wrap.append(mainBtn, closeX);
        } else {
            const mainBtn = wrap.querySelector(".supercord-alert-btn");
            if (mainBtn) {
                mainBtn.title = t.alertTip;
                mainBtn.setAttribute("aria-label", t.alertTip);
            }
            const closeX = wrap.querySelector(".supercord-alert-x");
            if (closeX) {
                closeX.title = t.alertDismissTip;
                closeX.setAttribute("aria-label", t.alertDismissTip);
            }
        }

        wrap.classList.toggle("supercord-alert-fixed", !isTrailing);
        if (isTrailing) {
            if (wrap.parentElement !== trailing || trailing.firstElementChild !== wrap) {
                try { trailing.insertBefore(wrap, trailing.firstElementChild); } catch {}
            }
        } else if (wrap.parentElement !== targetHost) {
            try { targetHost.appendChild(wrap); } catch {}
        }

        if (alertPopoverOpen) {
            renderAlertPopover(wrap);
        }
    }

    function findSettingsSidebarPair() {
        const candidates = Array.from(
            document.querySelectorAll('[role="tab"], nav [class*="item_"], [class*="side_"] [class*="item_"], [class*="sidebar_"] button, [class*="sidebar_"] div[tabindex]')
        );
        let pluginsEl = null;
        let vencordEl = null;
        for (const el of candidates) {
            if (el.id === NAV_ITEM_ID || el.closest(`#${SETTINGS_PAGE_ID}`) || el.closest(`#${SECTION_ID}`)) continue;
            const txt = String(el.textContent || "").trim();
            if (txt === "Plugins" && !pluginsEl) pluginsEl = el;
            else if (txt === "Vencord" && !vencordEl) vencordEl = el;
        }
        if (!pluginsEl || !vencordEl) return null;

        // Walk up both nodes to their shared sibling container (sidebar list)
        const vAncestors = new Set();
        let cur = vencordEl;
        while (cur && cur !== document.body) {
            vAncestors.add(cur);
            cur = cur.parentElement;
        }
        let shared = pluginsEl.parentElement;
        while (shared && shared !== document.body && !vAncestors.has(shared)) {
            shared = shared.parentElement;
        }
        if (!shared || shared === document.body) return null;

        let pluginsChild = pluginsEl;
        while (pluginsChild && pluginsChild.parentElement !== shared) pluginsChild = pluginsChild.parentElement;
        let vencordChild = vencordEl;
        while (vencordChild && vencordChild.parentElement !== shared) vencordChild = vencordChild.parentElement;
        if (!pluginsChild || !vencordChild || pluginsChild === vencordChild) return null;

        return { list: shared, vencordEl: vencordChild, pluginsEl: pluginsChild, pluginsTab: pluginsEl };
    }

    function findSettingsPaneLayout(sidebarList) {
        if (!sidebarList) return null;

        // 1. Legacy fullscreen Discord Settings (standardSidebarView_)
        const legacyView = sidebarList.closest('[class*="standardSidebarView_"]');
        if (legacyView) {
            const col = legacyView.querySelector('[class*="contentColumn_"]') ||
                legacyView.querySelector('[class*="contentRegionScroller_"] > div') ||
                legacyView.querySelector('[class*="contentRegion_"]');
            const sidebarRoot = sidebarList.closest('[class*="sidebarRegion_"]') ||
                sidebarList.closest('nav') ||
                sidebarList;
            if (col) return { col, sidebarRoot, needsOwnScroll: false };
        }

        // 2. Modern Discord Settings modal redesign (structural sibling lookup)
        let cur = sidebarList;
        let sidebarRoot = sidebarList;
        let rightPane = null;
        const stopAt = sidebarList.closest('[role="dialog"]') || document.body;

        for (let depth = 0; depth < 14 && cur && cur !== document.body; depth++) {
            const parent = cur.parentElement;
            if (!parent) break;
            const siblings = Array.from(parent.children).filter(el => {
                if (el === cur || el.id === SETTINGS_PAGE_ID || el.id === TOAST_ID) return false;
                if (el.contains(sidebarList)) return false;
                const tag = el.tagName;
                if (tag === "SCRIPT" || tag === "STYLE") return false;
                const r = el.getBoundingClientRect();
                return r.width >= 260 && r.height >= 200;
            });
            if (siblings.length > 0) {
                siblings.sort((a, b) => {
                    const ra = a.getBoundingClientRect();
                    const rb = b.getBoundingClientRect();
                    return (rb.width * rb.height) - (ra.width * ra.height);
                });
                sidebarRoot = cur;
                rightPane = siblings[0];
                break;
            }
            if (parent === stopAt) break;
            cur = parent;
        }

        if (!rightPane) {
            const fallback = (stopAt !== document.body ? stopAt : document).querySelector(
                '[class*="contentColumn_"], [class*="contentRegionScroller_"] > div, [class*="contentRegion_"], [role="tabpanel"]'
            );
            if (!fallback) return null;
            const col = fallback.getAttribute("role") === "tabpanel" && fallback.parentElement
                ? fallback.parentElement
                : fallback;
            return { col, sidebarRoot, needsOwnScroll: true };
        }

        // Prefer the parent of an active tabpanel inside rightPane so native header/close button stays visible
        const tabpanel = rightPane.querySelector('[role="tabpanel"]');
        if (tabpanel && tabpanel.parentElement && rightPane.contains(tabpanel.parentElement)) {
            const pr = tabpanel.parentElement.getBoundingClientRect();
            if (pr.width >= 240 && pr.height >= 150) {
                const oy = getComputedStyle(tabpanel.parentElement).overflowY;
                return {
                    col: tabpanel.parentElement,
                    sidebarRoot,
                    needsOwnScroll: oy !== "auto" && oy !== "scroll"
                };
            }
        }

        // Otherwise pick the largest scrollable container inside rightPane that doesn't wrap the close button
        const hasCloseBtn = (el) => Boolean(
            el.querySelector('[aria-label="Close"], [aria-label="Cerrar"], [aria-label*="Close" i], [aria-label*="Cerrar" i], [class*="closeButton"]')
        );
        let bestScroll = null;
        let bestArea = 0;
        const candidates = [rightPane, ...Array.from(rightPane.querySelectorAll("div, main, section"))];
        for (const el of candidates) {
            if (el.id === SETTINGS_PAGE_ID || el.closest(`#${SETTINGS_PAGE_ID}`)) continue;
            if (el !== rightPane && hasCloseBtn(el)) continue;
            const r = el.getBoundingClientRect();
            if (r.width < 260 || r.height < 180) continue;
            const oy = getComputedStyle(el).overflowY;
            if (oy === "auto" || oy === "scroll") {
                const area = r.width * r.height;
                if (area > bestArea) {
                    bestArea = area;
                    bestScroll = el;
                }
            }
        }
        if (bestScroll) {
            return { col: bestScroll, sidebarRoot, needsOwnScroll: false };
        }

        // Fallback: largest direct child of rightPane without the close button
        const nonHeaderKids = Array.from(rightPane.children).filter(el => {
            if (el.id === SETTINGS_PAGE_ID) return false;
            if (hasCloseBtn(el)) return false;
            const r = el.getBoundingClientRect();
            return r.width >= 240 && r.height >= 150;
        });
        if (nonHeaderKids.length > 0) {
            nonHeaderKids.sort((a, b) => {
                const ra = a.getBoundingClientRect();
                const rb = b.getBoundingClientRect();
                return (rb.width * rb.height) - (ra.width * ra.height);
            });
            const col = nonHeaderKids[0];
            const oy = getComputedStyle(col).overflowY;
            return { col, sidebarRoot, needsOwnScroll: oy !== "auto" && oy !== "scroll" };
        }

        const oy = getComputedStyle(rightPane).overflowY;
        return { col: rightPane, sidebarRoot, needsOwnScroll: oy !== "auto" && oy !== "scroll" };
    }

    function findSettingsContentColumn(sidebarList) {
        return findSettingsPaneLayout(sidebarList)?.col || null;
    }

    function closeSuperCordSettingsTab() {
        superCordTabActive = false;
        const navItem = document.getElementById(NAV_ITEM_ID);
        if (navItem) {
            navItem.classList.remove("supercord-nav-active");
            navItem.setAttribute("aria-selected", "false");
        }
        const page = document.getElementById(SETTINGS_PAGE_ID);
        if (page) {
            const parent = page.parentElement;
            page.remove();
            if (parent) {
                for (const child of Array.from(parent.children)) {
                    child.classList.remove("supercord-hidden-native-pane");
                }
            }
        }
        document.querySelectorAll(".supercord-hidden-native-pane").forEach(el => {
            el.classList.remove("supercord-hidden-native-pane");
        });
    }

    function buildSettingsSwitch(checked, onChange) {
        const label = document.createElement("label");
        label.className = "supercord-toggle-switch";
        const chk = document.createElement("input");
        chk.type = "checkbox";
        chk.checked = Boolean(checked);
        chk.addEventListener("change", () => onChange(chk.checked));
        const track = document.createElement("span");
        track.className = "supercord-toggle-track";
        label.append(chk, track);
        return label;
    }

    function createNativeSlider({ label, min, max, step, value, formatValue, onInput, onCommit }) {
        const wrap = document.createElement("div");
        wrap.className = "supercord-dc-slider-block";

        const head = document.createElement("div");
        head.className = "supercord-dc-slider-head";
        const lbl = document.createElement("span");
        lbl.className = "supercord-dc-slider-label";
        lbl.textContent = label;
        const valEl = document.createElement("span");
        valEl.className = "supercord-dc-slider-val";
        valEl.textContent = formatValue(value);
        head.append(lbl, valEl);

        const slider = document.createElement("input");
        slider.type = "range";
        slider.min = String(min);
        slider.max = String(max);
        slider.step = String(step);
        slider.value = String(value);
        slider.className = "supercord-dc-slider";

        const updateFill = (v) => {
            const pct = max > min ? ((v - min) / (max - min)) * 100 : 0;
            slider.style.setProperty("--sc-slider-pct", `${Math.min(100, Math.max(0, pct))}%`);
        };
        updateFill(value);

        let timer = null;
        let lastCommittedVal = Number(value);
        const flushCommit = () => {
            if (timer) { clearTimeout(timer); timer = null; }
            const num = Number(slider.value);
            if (num === lastCommittedVal) return;
            lastCommittedVal = num;
            onCommit?.(num);
        };
        slider.addEventListener("input", () => {
            const num = Number(slider.value);
            valEl.textContent = formatValue(num);
            updateFill(num);
            onInput?.(num);
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => {
                timer = null;
                if (num !== lastCommittedVal) {
                    lastCommittedVal = num;
                    onCommit?.(num);
                }
            }, 120);
        });
        slider.addEventListener("change", flushCommit);
        slider.addEventListener("pointerup", flushCommit);

        wrap.append(head, slider);
        return wrap;
    }

    function createNativeToggleRow(title, desc, checked, onChange) {
        const row = document.createElement("div");
        row.className = "supercord-dc-row";
        const text = document.createElement("div");
        text.className = "supercord-dc-row-text";
        const titleEl = document.createElement("div");
        titleEl.className = "supercord-dc-row-title";
        titleEl.textContent = title;
        text.appendChild(titleEl);
        if (desc) {
            const descEl = document.createElement("div");
            descEl.className = "supercord-dc-row-desc";
            descEl.textContent = desc;
            text.appendChild(descEl);
        }
        row.append(text, buildSettingsSwitch(checked, onChange));
        return row;
    }

    function createNativeLangSelect() {
        const wrap = document.createElement("div");
        wrap.className = "supercord-dc-select-wrap";
        const cur = LANGS.find(l => l.code === uiState.lang) || LANGS[0];

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "supercord-dc-select";
        const left = document.createElement("span");
        left.className = "supercord-dc-select-left";
        left.appendChild(createFlagSvg(cur.code));
        const txt = document.createElement("span");
        txt.textContent = cur.label;
        left.appendChild(txt);

        const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        chevron.setAttribute("viewBox", "0 0 24 24");
        chevron.setAttribute("width", "16");
        chevron.setAttribute("height", "16");
        chevron.setAttribute("fill", "none");
        chevron.setAttribute("stroke", "currentColor");
        chevron.setAttribute("stroke-width", "2");
        chevron.setAttribute("stroke-linecap", "round");
        chevron.setAttribute("stroke-linejoin", "round");
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", "M6 9l6 6 6-6");
        chevron.appendChild(p);

        trigger.append(left, chevron);

        let menu = null;
        let outsideBindTimer = null;
        const closeMenu = () => {
            if (outsideBindTimer) { clearTimeout(outsideBindTimer); outsideBindTimer = null; }
            if (menu) { menu.remove(); menu = null; }
            trigger.classList.remove("supercord-dc-select-open");
            document.removeEventListener("mousedown", onOutside);
        };
        const onOutside = (ev) => {
            if (!wrap.contains(ev.target)) closeMenu();
        };

        trigger.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (menu) { closeMenu(); return; }
            menu = document.createElement("div");
            menu.className = "supercord-dc-select-menu";
            for (const l of LANGS) {
                const opt = document.createElement("button");
                opt.type = "button";
                opt.className = "supercord-dc-select-option" + (l.code === uiState.lang ? " supercord-dc-select-option-active" : "");
                const oLeft = document.createElement("span");
                oLeft.className = "supercord-dc-select-left";
                oLeft.appendChild(createFlagSvg(l.code));
                const oTxt = document.createElement("span");
                oTxt.textContent = l.label;
                oLeft.appendChild(oTxt);
                opt.appendChild(oLeft);
                if (l.code === uiState.lang) {
                    const chk = document.createElement("span");
                    chk.className = "supercord-dc-select-check";
                    chk.textContent = "✓";
                    opt.appendChild(chk);
                }
                opt.addEventListener("click", () => {
                    closeMenu();
                    setLanguage(l.code);
                });
                menu.appendChild(opt);
            }
            wrap.appendChild(menu);
            trigger.classList.add("supercord-dc-select-open");
            outsideBindTimer = setTimeout(() => {
                outsideBindTimer = null;
                if (menu) document.addEventListener("mousedown", onOutside);
            }, 0);
        });

        wrap.appendChild(trigger);
        return wrap;
    }

    function renderSuperCordSettingsPage(contentCol, sidebarPair, needsOwnScroll = false) {
        if (!contentCol) return;
        const t = tr();

        let page = document.getElementById(SETTINGS_PAGE_ID);
        if (!page) {
            page = document.createElement("section");
            page.id = SETTINGS_PAGE_ID;
            contentCol.appendChild(page);
        } else if (page.parentElement !== contentCol) {
            const prevParent = page.parentElement;
            contentCol.appendChild(page);
            if (prevParent) {
                for (const child of Array.from(prevParent.children)) {
                    child.classList.remove("supercord-hidden-native-pane");
                }
            }
        }
        page.className = "supercord-settings-page" + (needsOwnScroll ? " supercord-settings-page-scrollable" : "");

        // Hide Discord/Vencord's active native tab panel while SuperCord tab is selected
        // (never hide the native header/close button if it lives in the same parent)
        for (const child of Array.from(contentCol.children)) {
            if (child === page) continue;
            if (child.querySelector?.('[aria-label="Close"], [aria-label="Cerrar"], [aria-label*="Close" i], [aria-label*="Cerrar" i], [class*="closeButton"]')) {
                continue;
            }
            child.classList.add("supercord-hidden-native-pane");
        }

        // Avoid wiping the settings page DOM mid-drag when a background state update arrives.
        const installedCountNow = uiState.plugins.filter(p => p.installed).length;
        const totalUpdNow = uiState.plugins.filter(p => p.hasUpdate).length + (uiState.selfUpdate?.hasUpdate ? 1 : 0);
        const structKey = [
            uiState.lang,
            uiState.version,
            Boolean(uiState.safeModeActive),
            Boolean(uiState.pendingRestart),
            Boolean(uiState.vencordTransparent),
            Boolean(uiState.checking),
            Boolean(uiState.updatingAll),
            Boolean(uiState.selfUpdate?.hasUpdate),
            uiState.selfUpdate?.latestVersion || "",
            totalUpdNow > 0 ? "hasUpd" : "noUpd",
            bootRealTransparency ? "bootOn" : "bootOff",
            uiState.window?.realTransparency ? "winOn" : "winOff",
            uiState.window?.perPanelOpacity ? "ppOn" : "ppOff",
            uiState.window?.homeIconEnabled ? "hiOn" : "hiOff",
            uiState.window?.homeIconStyle || "water",
            uiState.window?.homeIconAnimate ? "hiAnim1" : "hiAnim0",
            uiState.platform === "darwin" ? "mac" : (uiState.platform === "linux" ? "lin" : "win"),
            uiState.motionWm?.detected ? "mwmDet" : "mwmNone",
            uiState.motionWm?.isFixed ? "mwmFix" : "mwmOpen",
            uiState.motionWmBusy ? "mwmBusy" : "mwmIdle"
        ].join("|");
        if (page.dataset.scStructKey === structKey && page.childElementCount > 0) {
            const sliderEl = page.querySelector(".supercord-dc-slider");
            const sliderValEl = page.querySelector(".supercord-dc-slider-val");
            const isDraggingSlider = sliderEl && document.activeElement === sliderEl;
            if (!isDraggingSlider && sliderEl) {
                const pct = Math.round((uiState.window.bgOpacity ?? 0.38) * 100);
                if (Number(sliderEl.value) !== pct) {
                    sliderEl.value = String(pct);
                    sliderEl.style.setProperty("--sc-slider-pct", `${Math.min(100, Math.max(0, pct))}%`);
                    if (sliderValEl) sliderValEl.textContent = `${pct}%`;
                }
            }
            const autoChk = page.querySelector('[data-sc-control="autoUpdate"] input');
            if (autoChk) autoChk.checked = Boolean(uiState.autoUpdate);
            const minChk = page.querySelector('[data-sc-control="preventMin"] input');
            if (minChk) minChk.checked = uiState.window.preventStartMinimized !== false;
            const metaEl = page.querySelector('[data-sc-control="updMeta"]');
            if (metaEl) metaEl.textContent = t.installed(installedCountNow) + (totalUpdNow > 0 ? ` · ${t.updates(totalUpdNow)}` : "");
            const statusEl = page.querySelector(".supercord-dc-status");
            if (statusEl) {
                statusEl.textContent = (uiState.window.realTransparency !== bootRealTransparency)
                    ? t.winRestartNotice
                    : (lastWinStatusMsg || "");
            }
            const pluginsPreviewEl = page.querySelector('[data-sc-control="pluginsPreview"]');
            if (pluginsPreviewEl) {
                renderSettingsPluginsPreview(pluginsPreviewEl, sidebarPair);
            }
            return;
        }
        page.dataset.scStructKey = structKey;

        page.innerHTML = "";

        // Clean native-style page header
        const header = document.createElement("div");
        header.className = "supercord-dc-header";
        const hLeft = document.createElement("div");
        hLeft.className = "supercord-dc-header-left";
        const avatar = document.createElement("img");
        avatar.className = "supercord-dc-avatar";
        avatar.src = avatarSrc;
        avatar.alt = AUTHOR_NAME;
        avatar.title = t.authorTip;
        avatar.addEventListener("error", () => avatar.remove());
        avatar.addEventListener("click", () => getNativeBridge()?.openExternal(AUTHOR_GITHUB_URL));
        const hInfo = document.createElement("div");
        hInfo.className = "supercord-dc-header-info";
        const hTitleRow = document.createElement("div");
        hTitleRow.className = "supercord-dc-title-row";
        const hTitle = document.createElement("h1");
        hTitle.className = "supercord-dc-title";
        hTitle.textContent = "SuperCord";
        const vPill = document.createElement("span");
        vPill.className = uiState.selfUpdate?.hasUpdate
            ? "supercord-version-pill supercord-version-pill-update"
            : "supercord-version-pill";
        vPill.textContent = uiState.selfUpdate?.hasUpdate && uiState.selfUpdate?.latestVersion
            ? `v${uiState.version} → v${uiState.selfUpdate.latestVersion}`
            : `v${uiState.version}`;
        hTitleRow.append(hTitle, vPill);
        hInfo.append(hTitleRow);
        hLeft.append(avatar, hInfo);

        const hRight = document.createElement("div");
        hRight.className = "supercord-dc-btn-row";
        const githubBtn = document.createElement("button");
        githubBtn.type = "button";
        githubBtn.className = "supercord-dc-btn supercord-dc-btn-icon";
        githubBtn.title = t.supercordPagesTip;
        githubBtn.setAttribute("aria-label", t.supercordPagesTip);
        githubBtn.appendChild(createSvgIcon("github"));
        githubBtn.addEventListener("click", () => getNativeBridge()?.openExternal(uiState.homeUrl || SUPERCORD_REPO_URL));
        hRight.appendChild(githubBtn);
        header.append(hLeft, hRight);
        page.appendChild(header);

        if (uiState.safeModeActive) {
            const sm = document.createElement("div");
            sm.className = "supercord-safemode-banner";
            const msg = document.createElement("span");
            msg.textContent = t.safeModeMsg;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "supercord-dc-btn supercord-dc-btn-primary";
            btn.textContent = t.safeModeBtn;
            btn.addEventListener("click", async () => {
                const bridge = getNativeBridge();
                if (!bridge) return;
                await bridge.clearSafeMode().catch(() => {});
                await bridge.restartDiscord().catch(() => {});
            });
            sm.append(msg, btn);
            page.appendChild(sm);
        }

        if (uiState.pendingRestart) {
            const rb = document.createElement("div");
            rb.className = "supercord-restart-banner";
            const rmsg = document.createElement("span");
            rmsg.textContent = t.restartMsg;
            const rbtn = document.createElement("button");
            rbtn.type = "button";
            rbtn.className = "supercord-dc-btn supercord-dc-btn-primary";
            rbtn.textContent = t.restartBtn;
            rbtn.addEventListener("click", () => getNativeBridge()?.restartDiscord());
            rb.append(rmsg, rbtn);
            page.appendChild(rb);
        }

        let winStatusEl = null;
        const persistWindowCfg = async (patch, rerender = false) => {
            const mySeq = ++windowCfgSeq;
            const bridge = getNativeBridge();
            const mergedPatch = {
                bgOpacity: uiState.window.bgOpacity,
                perPanelOpacity: Boolean(uiState.window.perPanelOpacity),
                ...patch
            };
            uiState.window = { ...uiState.window, ...mergedPatch };
            syncGlassModeClass();
            if (!bridge?.setWindowConfig) {
                if (rerender) scheduleSync();
                return;
            }
            try {
                const res = await bridge.setWindowConfig(mergedPatch);
                // Ignore stale out-of-order responses from rapid slider drags
                if (mySeq !== windowCfgSeq) return;
                if (res?.state) {
                    if (rerender) applyRemoteState(res.state, { applyWindow: true });
                    else if (res.state.window) {
                        uiState.window = { ...uiState.window, ...res.state.window };
                        syncGlassModeClass();
                    }
                } else if (res?.window) {
                    uiState.window = res.window;
                    syncGlassModeClass();
                }
                if (typeof res?.vencordTransparent === "boolean") {
                    uiState.vencordTransparent = res.vencordTransparent;
                }
                lastWinStatusMsg = res?.pendingRestart ? t.winSavedRestart : t.winSavedLive;
                if (winStatusEl) winStatusEl.textContent = lastWinStatusMsg;
                if (rerender) scheduleSync();
            } catch (err) {
                if (mySeq !== windowCfgSeq) return;
                lastWinStatusMsg = err?.message || String(err);
                if (winStatusEl) winStatusEl.textContent = lastWinStatusMsg;
                if (rerender) scheduleSync();
            }
        };

        const addDivider = () => {
            const d = document.createElement("div");
            d.className = "supercord-dc-divider";
            page.appendChild(d);
        };

        // --- Section 0: Plugins preview (first 3 cards + transparent "view all" card when > 3) ---
        addDivider();
        const pluginsSection = document.createElement("div");
        pluginsSection.className = "supercord-dc-section";
        pluginsSection.dataset.scControl = "pluginsPreview";
        renderSettingsPluginsPreview(pluginsSection, sidebarPair);
        page.appendChild(pluginsSection);

        // --- Section 1: Window & Transparency (native flat Discord style) ---
        addDivider();
        const winSection = document.createElement("div");
        winSection.className = "supercord-dc-section";

        if (uiState.vencordTransparent) {
            const warn = document.createElement("div");
            warn.className = "supercord-win-warn";
            const wMsg = document.createElement("span");
            wMsg.textContent = t.winVencordWarn;
            const fixBtn = document.createElement("button");
            fixBtn.type = "button";
            fixBtn.className = "supercord-dc-btn supercord-dc-btn-primary";
            fixBtn.textContent = t.winFixVencordBtn;
            fixBtn.addEventListener("click", async () => {
                fixBtn.disabled = true;
                await persistWindowCfg({ fixVencordTransparency: true, realTransparency: true }, true);
                await getNativeBridge()?.restartDiscord?.();
            });
            warn.append(wMsg, fixBtn);
            winSection.appendChild(warn);
        }

        // Single Real Transparency toggle (auto-disables Vencord transparency; applies on restart)
        // + either unified Background Opacity slider or Per-Panel Opacity sliders (live).
        const showOpacityControls = Boolean(bootRealTransparency && uiState.window.realTransparency);
        const perPanelOn = Boolean(uiState.window.perPanelOpacity);

        const realTransDesc = uiState.platform === "darwin"
            ? t.winRealTransDescMac
            : (uiState.platform === "linux" ? t.winRealTransDescLinux : t.winRealTransDesc);

        winSection.appendChild(
            createNativeToggleRow(
                t.winRealTransTitle,
                realTransDesc,
                Boolean(uiState.window.realTransparency),
                (checked) => {
                    void persistWindowCfg({ realTransparency: checked }, true);
                }
            )
        );

        if (showOpacityControls) {
            const bgOpacitySlider = createNativeSlider({
                label: t.winBgOpacityLabel,
                min: 0,
                max: 100,
                step: 1,
                value: Math.round((uiState.window.bgOpacity ?? 0.38) * 100),
                formatValue: (v) => `${Math.round(v)}%`,
                onInput: (v) => {
                    uiState.window = { ...uiState.window, bgOpacity: v / 100 };
                    syncGlassModeClass();
                },
                onCommit: (v) => { void persistWindowCfg({ bgOpacity: v / 100 }, false); }
            });
            winSection.appendChild(bgOpacitySlider);

            winSection.appendChild(
                createNativeToggleRow(
                    t.winPerPanelTitle,
                    t.winPerPanelDesc,
                    perPanelOn,
                    (checked) => {
                        void persistWindowCfg({ perPanelOpacity: checked }, false);
                    }
                )
            );
        }

        // Prevent starting minimized
        const preventMinRow = createNativeToggleRow(
            t.winPreventMinTitle,
            t.winPreventMinDesc,
            uiState.window.preventStartMinimized !== false,
            (checked) => { void persistWindowCfg({ preventStartMinimized: checked }, false); }
        );
        preventMinRow.dataset.scControl = "preventMin";
        winSection.appendChild(preventMinRow);

        // Custom Discord Home Icon switcher (water, gold, dark magic, crystal, ocean + optional animation)
        const homeIconEnabled = Boolean(uiState.window.homeIconEnabled);
        const homeIconStyle = HOME_ICON_STYLES.includes(uiState.window.homeIconStyle) ? uiState.window.homeIconStyle : "water";
        const homeIconAnimate = Boolean(uiState.window.homeIconAnimate);

        const homeIconRow = createNativeToggleRow(
            t.homeIconToggleTitle,
            t.homeIconToggleDesc,
            homeIconEnabled,
            (checked) => {
                uiState.window = { ...uiState.window, homeIconEnabled: checked };
                syncHomeIcon();
                void persistWindowCfg({ homeIconEnabled: checked }, true);
            }
        );
        homeIconRow.dataset.scControl = "homeIconToggle";
        winSection.appendChild(homeIconRow);

        if (homeIconEnabled) {
            const picker = document.createElement("div");
            picker.className = "supercord-hi-picker";
            for (const st of HOME_ICON_STYLES) {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "supercord-hi-chip" + (homeIconStyle === st ? " is-selected" : "");
                chip.setAttribute("aria-pressed", homeIconStyle === st ? "true" : "false");
                const svg = createHomeIconSvg(st, homeIconAnimate, 34);
                svg.classList.add("sc-hi-preview");
                const lbl = document.createElement("span");
                lbl.textContent = t.homeIconStyles[st] || st;
                chip.append(svg, lbl);
                chip.addEventListener("click", () => {
                    uiState.window = { ...uiState.window, homeIconStyle: st };
                    syncHomeIcon();
                    void persistWindowCfg({ homeIconStyle: st }, true);
                });
                picker.appendChild(chip);
            }
            winSection.appendChild(picker);

            const animRow = createNativeToggleRow(
                t.homeIconAnimateTitle,
                t.homeIconAnimateDesc,
                homeIconAnimate,
                (checked) => {
                    uiState.window = { ...uiState.window, homeIconAnimate: checked };
                    syncHomeIcon();
                    void persistWindowCfg({ homeIconAnimate: checked }, true);
                }
            );
            animRow.dataset.scControl = "homeIconAnimate";
            winSection.appendChild(animRow);
        }

        // MotionWM focus slowdown fix (Windows-only; disabled automatically when config.toml is not detected)
        const isWindowsPlatform = uiState.platform === "win32";
        if (isWindowsPlatform) {
            const mwm = uiState.motionWm || { detected: false, renderer: null, isFixed: false };
            const mwmRow = document.createElement("div");
            mwmRow.className = "supercord-dc-row";
            mwmRow.dataset.scControl = "motionWm";
            const mwmInfo = document.createElement("div");
            mwmInfo.className = "supercord-dc-row-text";
            const mwmTitle = document.createElement("div");
            mwmTitle.className = "supercord-dc-row-title";
            mwmTitle.textContent = t.winMotionWmTitle;
            const mwmDesc = document.createElement("div");
            mwmDesc.className = "supercord-dc-row-desc";
            mwmDesc.textContent = !mwm.detected
                ? t.winMotionWmNotDetected
                : (mwm.isFixed ? t.winMotionWmAppliedDesc : t.winMotionWmDesc);
            mwmInfo.append(mwmTitle, mwmDesc);

            const mwmBtn = document.createElement("button");
            mwmBtn.type = "button";
            mwmBtn.className = (mwm.detected && !mwm.isFixed)
                ? "supercord-dc-btn supercord-dc-btn-primary"
                : "supercord-dc-btn";
            mwmBtn.disabled = !mwm.detected || Boolean(mwm.isFixed) || Boolean(uiState.motionWmBusy) || !getNativeBridge()?.fixMotionWm;
            mwmBtn.textContent = uiState.motionWmBusy
                ? t.winMotionWmApplyingBtn
                : (mwm.isFixed ? t.winMotionWmFixedBtn : t.winMotionWmFixBtn);
            mwmBtn.addEventListener("click", async () => {
                const bridge = getNativeBridge();
                if (!bridge?.fixMotionWm || uiState.motionWmBusy || !uiState.motionWm?.detected) return;
                uiState.motionWmBusy = true;
                scheduleSync();
                try {
                    const res = await bridge.fixMotionWm();
                    if (res?.status && typeof res.status === "object") {
                        uiState.motionWm = res.status;
                    }
                    if (res?.ok) {
                        lastWinStatusMsg = res.reloaded ? t.winMotionWmSaved : t.winMotionWmSavedNoReload;
                    } else {
                        lastWinStatusMsg = res?.error || "Error";
                    }
                    if (res?.state) applyRemoteState(res.state);
                } catch (err) {
                    lastWinStatusMsg = err?.message || String(err);
                } finally {
                    uiState.motionWmBusy = false;
                    scheduleSync();
                }
            });
            mwmRow.append(mwmInfo, mwmBtn);
            winSection.appendChild(mwmRow);
        }

        winStatusEl = document.createElement("div");
        winStatusEl.className = "supercord-dc-status";
        winStatusEl.textContent = (uiState.window.realTransparency !== bootRealTransparency)
            ? t.winRestartNotice
            : (lastWinStatusMsg || "");
        winSection.appendChild(winStatusEl);
        page.appendChild(winSection);

        // --- Section 2: Updates ---
        addDivider();
        const updSection = document.createElement("div");
        updSection.className = "supercord-dc-section";
        const updTitle = document.createElement("h2");
        updTitle.className = "supercord-dc-section-title";
        updTitle.textContent = t.settingsUpdatesTitle;
        updSection.appendChild(updTitle);

        const autoUpdateRow = createNativeToggleRow(
            t.settingsAutoUpdateTitle,
            t.settingsAutoUpdateDesc,
            Boolean(uiState.autoUpdate),
            async (next) => {
                const bridge = getNativeBridge();
                uiState.autoUpdate = next;
                if (!bridge?.setAutoUpdate) return;
                try {
                    const res = await bridge.setAutoUpdate(next);
                    if (res?.state) applyRemoteState(res.state);
                    if (next) void runCheckUpdates(true);
                } catch {}
            }
        );
        autoUpdateRow.dataset.scControl = "autoUpdate";
        updSection.appendChild(autoUpdateRow);

        const installedCount = uiState.plugins.filter(p => p.installed).length;
        const totalUpd = uiState.plugins.filter(p => p.hasUpdate).length + (uiState.selfUpdate?.hasUpdate ? 1 : 0);
        const updFoot = document.createElement("div");
        updFoot.className = "supercord-dc-row";
        const updMeta = document.createElement("div");
        updMeta.className = "supercord-dc-row-desc";
        updMeta.dataset.scControl = "updMeta";
        updMeta.textContent = t.installed(installedCount) + (totalUpd > 0 ? ` · ${t.updates(totalUpd)}` : "");
        const updBtns = document.createElement("div");
        updBtns.className = "supercord-dc-btn-row";

        const chkBtn = document.createElement("button");
        chkBtn.type = "button";
        chkBtn.className = "supercord-dc-btn";
        chkBtn.disabled = uiState.checking || !getNativeBridge();
        chkBtn.textContent = uiState.checking ? t.checking : t.checkUpdates;
        chkBtn.addEventListener("click", () => runCheckUpdates(true));
        updBtns.appendChild(chkBtn);

        if (totalUpd > 0) {
            const allBtn = document.createElement("button");
            allBtn.type = "button";
            allBtn.className = "supercord-dc-btn supercord-dc-btn-primary";
            allBtn.disabled = uiState.updatingAll || !getNativeBridge();
            allBtn.textContent = t.settingsUpdateAllBtn;
            allBtn.addEventListener("click", async () => {
                const bridge = getNativeBridge();
                if (!bridge?.updateAll || uiState.updatingAll) return;
                uiState.updatingAll = true;
                scheduleSync();
                try {
                    const res = await bridge.updateAll();
                    if (res?.state) applyRemoteState(res.state);
                    if (res?.ok) {
                        await bridge.restartDiscord?.();
                    } else {
                        const baseErr = Array.isArray(res?.errors) && res.errors.length
                            ? res.errors.join(" · ")
                            : "Update failed";
                        const hasPartial = Boolean(res?.updatedPlugins?.length || res?.updatedSelf || res?.pendingRestart);
                        const errMsg = hasPartial ? `${baseErr} — ${t.toastPartialRestartNote}` : baseErr;
                        lastWinStatusMsg = errMsg;
                        showUpdateToast({ mode: "error", errorText: errMsg });
                    }
                } catch (err) {
                    const errMsg = err?.message || String(err);
                    lastWinStatusMsg = errMsg;
                    showUpdateToast({ mode: "error", errorText: errMsg });
                } finally {
                    uiState.updatingAll = false;
                    scheduleSync();
                }
            });
            updBtns.appendChild(allBtn);
        }

        const restartBtn = document.createElement("button");
        restartBtn.type = "button";
        restartBtn.className = "supercord-dc-btn";
        restartBtn.textContent = t.settingsRestartDiscordBtn;
        restartBtn.addEventListener("click", () => getNativeBridge()?.restartDiscord?.());
        updBtns.appendChild(restartBtn);

        updFoot.append(updMeta, updBtns);
        updSection.appendChild(updFoot);
        page.appendChild(updSection);

        // --- Section 3: Language (native Discord dropdown style) ---
        addDivider();
        const langSection = document.createElement("div");
        langSection.className = "supercord-dc-section";
        const langRow = document.createElement("div");
        langRow.className = "supercord-dc-row";
        const langText = document.createElement("div");
        langText.className = "supercord-dc-row-text";
        const langTitle = document.createElement("div");
        langTitle.className = "supercord-dc-row-title";
        langTitle.textContent = t.settingsLangTitle;
        const langDesc = document.createElement("div");
        langDesc.className = "supercord-dc-row-desc";
        langDesc.textContent = t.settingsLangDesc;
        langText.append(langTitle, langDesc);
        langRow.append(langText, createNativeLangSelect());
        langSection.appendChild(langRow);
        page.appendChild(langSection);
    }

    function ensureSidebarNavItem() {
        const pair = findSettingsSidebarPair();
        if (!pair) {
            if (superCordTabActive) closeSuperCordSettingsTab();
            return null;
        }

        const layout = findSettingsPaneLayout(pair.list);

        let navItem = document.getElementById(NAV_ITEM_ID);
        if (!navItem || navItem.parentElement !== pair.list || navItem.nextSibling !== pair.vencordEl) {
            if (!navItem) {
                navItem = document.createElement("div");
                navItem.id = NAV_ITEM_ID;
                navItem.setAttribute("role", "tab");
                navItem.setAttribute("tabindex", "0");
                // Inherit Discord's base sidebar tab classes minus any selected class
                const baseClasses = String(pair.pluginsEl.className || "")
                    .split(/\s+/)
                    .filter(c => c && !/selected|active/i.test(c));
                navItem.className = [...baseClasses, "supercord-nav-item"].join(" ");

                const dot = document.createElement("img");
                dot.className = "supercord-nav-avatar";
                dot.src = avatarSrc;
                dot.alt = "";
                dot.addEventListener("error", () => dot.remove());

                const lbl = document.createElement("span");
                lbl.className = "supercord-nav-label";
                lbl.textContent = "SuperCord";

                navItem.append(dot, lbl);

                const activate = (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    const curPair = findSettingsSidebarPair() || pair;
                    const curLayout = findSettingsPaneLayout(curPair.list);
                    superCordTabActive = true;
                    navItem.classList.add("supercord-nav-active");
                    navItem.setAttribute("aria-selected", "true");
                    ensureGlassOverridesLast();
                    if (curLayout?.col) {
                        renderSuperCordSettingsPage(curLayout.col, curPair, Boolean(curLayout.needsOwnScroll));
                    } else {
                        console.warn("[SuperCord] Could not locate settings content pane.");
                    }
                    refreshInitialState();
                };
                navItem.addEventListener("click", activate);
                navItem.addEventListener("keydown", (ev) => {
                    if (ev.key === "Enter" || ev.key === " ") activate(ev);
                });
            }
            try {
                pair.list.insertBefore(navItem, pair.vencordEl);
            } catch {}
        }

        // Tag the Settings dialog directly with a plain class so Chromium never depends on
        // :has(#supercord-settings-nav-item) invalidation when opening or switching tabs.
        if (bootRealTransparency) {
            const dlg = navItem.closest('[role="dialog"]') || pair.list.closest('[role="dialog"]');
            if (dlg && !dlg.classList.contains("supercord-settings-dialog")) {
                dlg.classList.add("supercord-settings-dialog");
                ensureGlassOverridesLast();
            }
        }

        // Bind close handler across the entire left sidebar (not just Vencord's group)
        const closeBindTarget = layout?.sidebarRoot || pair.list;
        if (!closeBindTarget.dataset.supercordNavBound) {
            closeBindTarget.dataset.supercordNavBound = "1";
            closeBindTarget.addEventListener("click", (ev) => {
                const target = ev.target;
                if (!target) return;
                if (target.id === NAV_ITEM_ID || target.closest?.(`#${NAV_ITEM_ID}`)) return;
                if (!target.closest?.('[role="tab"], button, [class*="item_"], a, [tabindex]')) return;
                if (superCordTabActive) closeSuperCordSettingsTab();
            }, true);
        }

        if (superCordTabActive) {
            navItem.classList.add("supercord-nav-active");
            navItem.setAttribute("aria-selected", "true");
            if (layout?.col) {
                renderSuperCordSettingsPage(layout.col, pair, Boolean(layout.needsOwnScroll));
            }
        }

        return pair;
    }

    function applyRemoteState(data, opts = {}) {
        if (!data || typeof data !== "object") return;
        if (data.version) uiState.version = data.version;
        uiState.safeModeActive = Boolean(data.safeModeActive);
        if (typeof data.autoUpdate === "boolean") uiState.autoUpdate = data.autoUpdate;
        if (data.homeUrl) uiState.homeUrl = data.homeUrl;
        if (data.platform) uiState.platform = data.platform;
        if (typeof data.vencordTransparent === "boolean") {
            uiState.vencordTransparent = data.vencordTransparent;
            if (!data.vencordTransparent) removeDismissedAlert("use-supercord-transparency");
        }
        if (data.motionWm && typeof data.motionWm === "object") {
            uiState.motionWm = {
                detected: Boolean(data.motionWm.detected),
                renderer: typeof data.motionWm.renderer === "string" ? data.motionWm.renderer : null,
                isFixed: Boolean(data.motionWm.isFixed)
            };
        }
        if (data.safeModeActive === false) removeDismissedAlert("exit-safe-mode");
        if (data.window && typeof data.window === "object" && (opts.applyWindow || windowCfgSeq === 0)) {
            const w = data.window;
            const legacyMode = String(w.mode || "off").toLowerCase();
            uiState.window = {
                realTransparency: typeof w.realTransparency === "boolean" ? w.realTransparency : legacyMode !== "off",
                bgOpacity: typeof w.bgOpacity === "number" ? w.bgOpacity : 0.38,
                perPanelOpacity: Boolean(w.perPanelOpacity),
                blurEnabled: typeof w.blurEnabled === "boolean" ? w.blurEnabled : (legacyMode === "acrylic" || legacyMode === "mica" || legacyMode === "tabbed"),
                blurPx: typeof w.blurPx === "number" ? w.blurPx : 14,
                clearVisionStyle: Boolean(w.clearVisionStyle),
                preventStartMinimized: w.preventStartMinimized !== false,
                homeIconEnabled: Boolean(w.homeIconEnabled),
                homeIconStyle: HOME_ICON_STYLES.includes(String(w.homeIconStyle || "").toLowerCase())
                    ? String(w.homeIconStyle).toLowerCase()
                    : "water",
                homeIconAnimate: Boolean(w.homeIconAnimate)
            };
            syncGlassModeClass();
            syncHomeIcon();
        }
        if (data.selfUpdate) uiState.selfUpdate = data.selfUpdate;
        if (typeof data.autoUpdatedThisRun === "boolean") uiState.autoUpdatedThisRun = data.autoUpdatedThisRun;
        if (typeof data.welcomeShown === "boolean") uiState.welcomeShown = data.welcomeShown;
        if (Array.isArray(data.lastUpdateErrors)) uiState.lastUpdateErrors = data.lastUpdateErrors;
        if (typeof data.pendingRestart === "boolean") uiState.pendingRestart = data.pendingRestart;
        if (Array.isArray(data.plugins)) {
            uiState.plugins = data.plugins;
        }
        uiState.lastError = data.error || null;
        normalizeEcosystemAuthors();
        scheduleSync();
        if (opts.notify) maybeNotifyUpdates(Boolean(opts.forceNotify));
        maybeShowRecNotice();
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
        ensureCachedAvatar();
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
        ensureSidebarNavItem();
        syncPanelsFadeMask();
        syncTopBarAlert();
        syncHomeIcon();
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
            if (!searchInput.dataset.supercordBound) {
                searchInput.dataset.supercordBound = "1";
                searchInput.addEventListener("input", () => {
                    uiState.query = searchInput.value || "";
                    scheduleSync();
                });
            }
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

    let observerTimer = null;

    function runObserverCheck() {
        observerTimer = null;
        if (bootRealTransparency && uiState.window?.perPanelOpacity) {
            if (!observedPanelsEl || !observedPanelsEl.isConnected) {
                syncPanelsFadeMask();
            }
        }
        if (!document.getElementById(ALERT_BTN_ID) && getActiveUndismissedAlerts().length > 0) {
            syncTopBarAlert();
        }
        if (uiState.window?.homeIconEnabled && !document.querySelector(`.${HOME_ICON_LAYER_CLASS}:not(.sc-hi-preview)`)) {
            syncHomeIcon();
        }
        const hasDialog = Boolean(document.querySelector('[role="dialog"]'));
        if (!hasDialog && !superCordTabActive) return;

        if (superCordTabActive && !findSettingsSidebarPair()) {
            closeSuperCordSettingsTab();
            return;
        }
        if (!document.getElementById(NAV_ITEM_ID) && findSettingsSidebarPair()) {
            scheduleSync();
            return;
        }
        if (!document.getElementById(SECTION_ID)) {
            if (findPluginsSearchInput()) scheduleSync();
        }
    }

    const observer = new MutationObserver(() => {
        if (observerTimer) return;
        observerTimer = setTimeout(runObserverCheck, 180);
    });

    function waitForDiscordCalmReady(maxWaitMs = 7500) {
        return new Promise((resolve) => {
            const started = Date.now();
            let settled = false;
            const finish = () => {
                if (settled) return;
                settled = true;
                resolve();
            };
            const scheduleCalmDelay = () => {
                setTimeout(() => {
                    if (typeof window.requestIdleCallback === "function") {
                        window.requestIdleCallback(() => finish(), { timeout: 600 });
                    } else {
                        finish();
                    }
                }, 1800);
            };
            const check = () => {
                const bodyReady = Boolean(document.body);
                const appMounted = bodyReady && Boolean(document.querySelector('nav[class*="guilds_"], [class*="base_"], [class*="loginForm_"]'));
                if (appMounted || (bodyReady && (Date.now() - started) >= maxWaitMs)) {
                    scheduleCalmDelay();
                    return;
                }
                setTimeout(check, 220);
            };
            check();
        });
    }

    async function launchWelcomeOverlayIfNeeded() {
        if (welcomeLaunched || uiState.welcomeShown || document.getElementById(WELCOME_DIALOG_ID)) return;
        const engine = window.__SUPERCORD_WELCOME_ENGINE__;
        if (!engine) return;
        welcomeLaunched = true;

        // Wait until Discord finishes its initial heavy boot storm so the 3D water animation runs silky smooth
        await waitForDiscordCalmReady();
        if (uiState.welcomeShown || !document.body || document.getElementById(WELCOME_DIALOG_ID)) return;

        const t = tr();
        const reducedMotion = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

        try { await engine.ensureOutfitFont?.(); } catch {}

        const dialog = document.createElement("dialog");
        dialog.id = WELCOME_DIALOG_ID;
        dialog.className = "sc-welcome-dialog";
        dialog.setAttribute("aria-label", t.welcomeAria);

        const canvas = document.createElement("canvas");
        canvas.className = "sc-welcome-canvas";
        canvas.setAttribute("aria-hidden", "true");
        dialog.appendChild(canvas);

        const ui = document.createElement("div");
        ui.className = "sc-welcome-ui";

        // Crisp intro avatar badge shown ONLY during Step A ("S" -> "Savyn")
        const savynBadge = document.createElement("div");
        savynBadge.className = "sc-welcome-savyn-badge";
        const dropRing = document.createElement("div");
        dropRing.className = "sc-welcome-drop-ring";
        const avImg = document.createElement("img");
        avImg.className = "sc-welcome-intro-avatar";
        avImg.src = avatarSrc;
        avImg.alt = AUTHOR_NAME;
        avImg.width = 400;
        avImg.height = 400;
        avImg.decoding = "async";
        avImg.addEventListener("error", () => avImg.remove());
        dropRing.appendChild(avImg);
        const creatorLbl = document.createElement("span");
        creatorLbl.className = "sc-welcome-creator-label";
        creatorLbl.textContent = t.welcomeCreatorLabel;
        savynBadge.append(dropRing, creatorLbl);

        // Tagline positioned dynamically right beneath the 3D "SuperCord" text
        const taglineEl = document.createElement("p");
        taglineEl.className = "sc-welcome-tagline-mid";
        taglineEl.textContent = t.welcomeTagline;

        // Crystal-water CTA button centered near bottom (no arrow icon per user request)
        const ctaWrap = document.createElement("div");
        ctaWrap.className = "sc-welcome-cta-wrap";

        const ctaBtn = document.createElement("button");
        ctaBtn.type = "button";
        ctaBtn.className = "sc-welcome-water-btn";
        const ctaLabel = document.createElement("span");
        ctaLabel.textContent = t.welcomeCtaBtn;
        ctaBtn.appendChild(ctaLabel);
        ctaWrap.appendChild(ctaBtn);

        // Bottom-left animated creator footer (matches SuperCord website footer)
        const footerEl = document.createElement("footer");
        footerEl.className = "sc-welcome-footer";
        const footerSig = document.createElement("div");
        footerSig.className = "sc-welcome-sig";

        const footerAvLink = document.createElement("a");
        footerAvLink.className = "sc-welcome-footer-avatar";
        footerAvLink.href = AUTHOR_GITHUB_URL;
        footerAvLink.target = "_blank";
        footerAvLink.rel = "noopener noreferrer";
        footerAvLink.setAttribute("aria-label", t.authorTip);
        footerAvLink.addEventListener("click", (ev) => {
            ev.preventDefault();
            getNativeBridge()?.openExternal(AUTHOR_GITHUB_URL);
        });
        const footerAvImg = document.createElement("img");
        footerAvImg.className = "sc-welcome-footer-avatar-img";
        footerAvImg.src = avatarSrc;
        footerAvImg.alt = AUTHOR_NAME;
        footerAvImg.width = 58;
        footerAvImg.height = 58;
        footerAvImg.addEventListener("error", () => footerAvLink.remove());
        footerAvLink.appendChild(footerAvImg);

        const footerCopy = document.createElement("div");
        footerCopy.className = "sc-welcome-sig-copy";
        const footerHead = document.createElement("div");
        footerHead.className = "sc-welcome-sig-head";
        const footerName = document.createElement("strong");
        footerName.textContent = "Savyn";
        const footerHandle = document.createElement("span");
        footerHandle.textContent = "@MVP-Savyn";
        footerHead.append(footerName, footerHandle);

        const manifestoBox = document.createElement("div");
        manifestoBox.className = "sc-welcome-manifesto-box";
        const manifestoGhost = document.createElement("p");
        manifestoGhost.className = "sc-welcome-manifesto-ghost";
        manifestoGhost.setAttribute("aria-hidden", "true");
        manifestoGhost.textContent = t.welcomeFooterManifesto;
        const manifestoLive = document.createElement("p");
        manifestoLive.className = "sc-welcome-manifesto-live";
        manifestoLive.setAttribute("aria-live", "polite");
        manifestoBox.append(manifestoGhost, manifestoLive);

        footerCopy.append(footerHead, manifestoBox);
        footerSig.append(footerAvLink, footerCopy);
        footerEl.appendChild(footerSig);

        // Plugin activation showcase (revealed when clicking "Activar plugins principales")
        const pluginsStage = document.createElement("div");
        pluginsStage.className = "sc-welcome-plugins-stage";
        pluginsStage.hidden = true;

        const cardsGrid = document.createElement("div");
        cardsGrid.className = "sc-welcome-cards-grid";
        pluginsStage.appendChild(cardsGrid);

        const skipBtn = document.createElement("button");
        skipBtn.type = "button";
        skipBtn.className = "sc-welcome-skip-btn";
        skipBtn.textContent = t.welcomeSkipBtn;

        ui.append(savynBadge, taglineEl, ctaWrap, footerEl, pluginsStage, skipBtn);
        dialog.appendChild(ui);
        document.body.appendChild(dialog);

        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");

        let stage = null;
        let tl = null;
        let closing = false;
        let showingPlugins = false;
        let activeVideoDialog = null;
        const { gsap } = engine;

        try {
            stage = await engine.createAquaticStage(canvas);
        } catch (err) {
            console.warn("[SuperCord Welcome] WebGL fallback active:", err);
            dialog.classList.add("sc-welcome-dialog-fallback");
            canvas.remove();
            const fbHero = document.createElement("div");
            fbHero.className = "sc-welcome-fallback-hero";
            const fbTitle = document.createElement("h1");
            fbTitle.className = "sc-welcome-fallback-title";
            fbTitle.textContent = "SuperCord";
            fbHero.appendChild(fbTitle);
            dialog.insertBefore(fbHero, ui);
        }

        const disposeVideoDialog = () => {
            if (!activeVideoDialog) return;
            const vd = activeVideoDialog;
            activeVideoDialog = null;
            const vid = vd.querySelector("video");
            if (vid) {
                try {
                    vid.pause();
                    vid.removeAttribute("src");
                    vid.load();
                } catch {}
            }
            try { if (vd.open) vd.close(); } catch {}
            vd.remove();
        };

        const openWelcomeVideoModal = (plugin, videoUrl) => {
            if (!videoUrl || !/^https:\/\//i.test(videoUrl)) return;
            disposeVideoDialog();

            const vd = document.createElement("dialog");
            vd.className = "sc-welcome-video-dialog";
            const titleId = `sc-wvid-title-${normKey(plugin.id)}`;
            vd.setAttribute("aria-labelledby", titleId);

            const shell = document.createElement("div");
            shell.className = "sc-welcome-video-shell";

            const head = document.createElement("div");
            head.className = "sc-welcome-video-head";
            const hTitle = document.createElement("h2");
            hTitle.id = titleId;
            hTitle.className = "sc-welcome-video-title";
            hTitle.textContent = String(plugin.name || plugin.id);

            const closeVidBtn = document.createElement("button");
            closeVidBtn.type = "button";
            closeVidBtn.className = "sc-welcome-video-close";
            closeVidBtn.setAttribute("aria-label", t.welcomeVideoClose);
            closeVidBtn.textContent = "×";
            closeVidBtn.autofocus = true;
            head.append(hTitle, closeVidBtn);

            const frame = document.createElement("div");
            frame.className = "sc-welcome-video-frame";

            const video = document.createElement("video");
            video.className = "sc-welcome-video-el";
            video.src = videoUrl;
            video.controls = true;
            video.autoplay = true;
            video.loop = true;
            video.muted = true;
            video.playsInline = true;
            video.preload = "metadata";
            video.setAttribute("playsinline", "");
            video.setAttribute("aria-label", String(plugin.name || plugin.id));

            video.addEventListener("error", () => {
                frame.innerHTML = "";
                const errMsg = document.createElement("p");
                errMsg.className = "sc-welcome-video-error";
                errMsg.textContent = t.welcomeVideoError;
                frame.appendChild(errMsg);
            });

            frame.appendChild(video);
            shell.append(head, frame);
            vd.appendChild(shell);
            dialog.appendChild(vd);
            activeVideoDialog = vd;

            closeVidBtn.addEventListener("click", () => disposeVideoDialog());
            vd.addEventListener("click", (ev) => {
                if (ev.target === vd) disposeVideoDialog();
            });
            vd.addEventListener("cancel", (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                disposeVideoDialog();
            });
            vd.addEventListener("close", () => {
                if (activeVideoDialog === vd) disposeVideoDialog();
            });

            if (typeof vd.showModal === "function") vd.showModal();
            else vd.setAttribute("open", "");
            closeVidBtn.focus?.();
        };

        const syncFinishButtonLabel = () => {
            if (showingPlugins) ctaLabel.textContent = t.welcomeDoneBtn;
        };

        const openSuperCordSettingsAfterWelcome = () => {
            const tryOpen = () => {
                const pair = findSettingsSidebarPair();
                const navBtn = document.getElementById(NAV_ITEM_ID) || pair?.navItem;
                if (navBtn) {
                    dispatchClick(navBtn);
                    return true;
                }
                if (pair?.pluginsTab) {
                    dispatchClick(pair.pluginsTab);
                    return true;
                }
                return false;
            };
            if (tryOpen()) return;
            const gearBtn = document.querySelector(
                'button[aria-label*="User Settings" i], button[aria-label*="Ajustes de usuario" i], button[aria-label*="Configura" i], button[aria-label*="Paramètres" i]'
            );
            if (gearBtn) dispatchClick(gearBtn);
            let attempts = 0;
            const poll = setInterval(() => {
                attempts++;
                if (tryOpen() || attempts >= 30) {
                    clearInterval(poll);
                }
            }, 100);
        };

        const closeWelcome = async ({ restart = false, openSettings = false } = {}) => {
            if (closing) return;
            closing = true;
            stopWelcomeTypewriter();
            window.removeEventListener("resize", syncTaglinePosition);
            disposeVideoDialog();
            if (tl) {
                try { tl.kill(); } catch {}
                tl = null;
            }
            uiState.welcomeShown = true;
            try { await getNativeBridge()?.markWelcomeShown?.(); } catch {}

            if (restart && getNativeBridge()?.restartDiscord) {
                await getNativeBridge().restartDiscord().catch(() => {});
                return;
            }

            dialog.setAttribute("data-closing", "");
            const anims = typeof dialog.getAnimations === "function"
                ? dialog.getAnimations({ subtree: false })
                : [];
            if (anims.length > 0) {
                await Promise.race([
                    Promise.allSettled(anims.map(a => a.finished)),
                    new Promise(r => setTimeout(r, 500))
                ]);
            } else {
                await new Promise(r => setTimeout(r, 250));
            }

            if (stage) {
                try { stage.stop(); } catch {}
                stage = null;
            }
            try { if (dialog.open) dialog.close(); } catch {}
            dialog.remove();
            delete window.__SUPERCORD_WELCOME_ENGINE__;

            if (openSettings) {
                openSuperCordSettingsAfterWelcome();
            }
        };

        const animateCardAlongCurve = (card, idx) => {
            if (reducedMotion || typeof card.animate !== "function") return;
            const rect = card.getBoundingClientRect();
            const vw = Math.max(window.innerWidth || 1, 1);
            const vh = Math.max(window.innerHeight || 1, 1);
            const endCx = rect.left + rect.width * 0.5;
            const endCy = rect.top + rect.height * 0.5;

            // Cubic Bezier mirroring the red back-to-front C-arc in the user's sketch:
            // emerges behind the right side of "SuperCord", swings wide right, dips forward, lands in slot
            const p0x = vw * 0.58 - endCx;
            const p0y = vh * 0.44 - endCy;
            const p1x = vw * 0.94 - endCx;
            const p1y = vh * 0.47 - endCy;
            const p2x = vw * 0.86 - endCx;
            const p2y = vh * 0.72 - endCy;

            const steps = 20;
            const frames = [];
            for (let i = 0; i <= steps; i++) {
                const u = i / steps;
                const inv = 1 - u;
                const x = (inv * inv * inv) * p0x + (3 * inv * inv * u) * p1x + (3 * inv * u * u) * p2x;
                const y = (inv * inv * inv) * p0y + (3 * inv * inv * u) * p1y + (3 * inv * u * u) * p2y;
                const z = -420 * (inv * inv);
                const sc = 0.24 + 0.76 * (1 - inv * inv * inv);
                const rotY = -44 * (inv * inv);
                const rotZ = 8 * (inv * inv);
                const op = u < 0.14 ? (u / 0.14) * 0.72 : (0.72 + ((u - 0.14) / 0.86) * 0.28);
                frames.push({
                    offset: u,
                    opacity: Math.min(1, op),
                    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${sc.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg)`
                });
            }

            card.animate(frames, {
                duration: 1080,
                delay: idx * 170,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "backwards"
            });
        };

        const probeAndAttachPreviewBtn = (plugin, viewBtn) => {
            const attachUrl = (url) => {
                if (!url || !/^https:\/\//i.test(url) || !viewBtn.isConnected) return;
                viewBtn.hidden = false;
                viewBtn.onclick = (ev) => {
                    ev.stopPropagation();
                    openWelcomeVideoModal(plugin, url);
                };
            };
            const cachedUrl = plugin.previewUrl || previewProbeCache.get(plugin.id) || null;
            if (cachedUrl) {
                attachUrl(cachedUrl);
                return;
            }
            if (!previewProbeCache.has(plugin.id) && plugin.fullName && getNativeBridge()?.getPluginPreview) {
                getNativeBridge().getPluginPreview(plugin.id).then((res) => {
                    const url = (res?.ok && typeof res.previewUrl === "string" && /^https:\/\//i.test(res.previewUrl))
                        ? res.previewUrl
                        : null;
                    previewProbeCache.set(plugin.id, url);
                    plugin.previewUrl = url;
                    if (url) attachUrl(url);
                }).catch(() => {});
            }
        };

        let typewriterTimer = null;
        let typewriterStarted = false;
        const stopWelcomeTypewriter = () => {
            if (typewriterTimer) {
                clearInterval(typewriterTimer);
                typewriterTimer = null;
            }
            manifestoLive.classList.remove("is-typing");
        };
        const startWelcomeTypewriter = (text) => {
            typewriterStarted = true;
            stopWelcomeTypewriter();
            const full = String(text || "");
            if (reducedMotion || !full) {
                manifestoLive.textContent = full;
                return;
            }
            let idx = 0;
            manifestoLive.textContent = "";
            manifestoLive.classList.add("is-typing");
            typewriterTimer = setInterval(() => {
                idx += 1;
                manifestoLive.textContent = full.slice(0, idx);
                if (idx >= full.length) {
                    stopWelcomeTypewriter();
                }
            }, 18);
        };

        const computeWelcomePose = () => {
            const tanHalf = Math.tan(18 * Math.PI / 180);
            const dVisH = 2 * 6.15 * tanHalf;
            const wVisH = 2 * 5.95 * tanHalf;
            const dFit = stage ? (Number(stage.state.discordFitScale) || 1) : 1;
            const wScale = stage ? (Number(stage.state.wordScale) || 1) : 1;

            // Keep "SuperCord" snug beneath the Discord icon on both vertical & horizontal windows
            const introDiscordY = 0.68;
            const introWordY = introDiscordY - (0.825 * dFit + 0.18 + 0.26 * wScale);
            const introWordBot = introWordY - 0.26 * wScale;
            const introTagPct = Math.min(75, Math.max(48, (0.5 - (introWordBot / wVisH)) * 100));

            // Showcase pose: lift & shrink both elements to leave generous space for cards + tagline
            const showcaseDiscordY = 1.28;
            const showcaseDiscordScale = 0.52;
            const showcaseWordY = 0.56;
            const showcaseWordScale = 0.68;
            const showcaseWordBot = showcaseWordY - 0.26 * wScale * showcaseWordScale;
            const showcaseTagPct = Math.min(50, Math.max(35, (0.5 - (showcaseWordBot / wVisH)) * 100));
            const showcaseStageTopPct = Math.min(58, Math.max(44, showcaseTagPct + 6.2));

            return {
                introDiscordY,
                introWordY,
                introTagTop: `calc(${introTagPct.toFixed(2)}% + 12px)`,
                showcaseDiscordY,
                showcaseDiscordScale,
                showcaseWordY,
                showcaseWordScale,
                showcaseTagTop: `calc(${showcaseTagPct.toFixed(2)}% + 8px)`,
                showcaseStageTop: `${showcaseStageTopPct.toFixed(2)}%`
            };
        };

        const syncTaglinePosition = () => {
            if (!stage) {
                taglineEl.style.top = showingPlugins ? "20%" : "56%";
                if (showingPlugins) pluginsStage.style.top = "28%";
                return;
            }
            const pose = computeWelcomePose();
            if (showingPlugins) {
                taglineEl.style.top = pose.showcaseTagTop;
                pluginsStage.style.top = pose.showcaseStageTop;
            } else {
                taglineEl.style.top = pose.introTagTop;
                // Keep live wordY snug under Discord logo if resized after intro completes
                if (stage.state.discordReveal > 0.9 && !tl?.isActive?.()) {
                    stage.state.discordY = pose.introDiscordY;
                    stage.state.wordY = pose.introWordY;
                }
            }
        };
        window.addEventListener("resize", syncTaglinePosition);

        const buildWelcomePluginCard = (plugin) => {
            const copy = getLocalizedCopy(plugin);

            const card = document.createElement("article");
            card.className = "sc-welcome-plugin-card";
            card.dataset.pluginId = plugin.id;

            const top = document.createElement("div");
            top.className = "sc-welcome-plugin-top";

            let iconWrap = createPluginIconBadge(plugin, "welcome");

            const nameBox = document.createElement("div");
            nameBox.className = "sc-welcome-plugin-namebox";
            const nameEl = document.createElement("h3");
            nameEl.className = "sc-welcome-plugin-name";
            nameEl.textContent = String(plugin.name || plugin.id);
            nameBox.appendChild(nameEl);

            let verEl = null;
            const syncVerBadge = () => {
                const verTxt = plugin.installedVersion || plugin.latestVersion;
                if (!verTxt) return;
                if (!verEl) {
                    verEl = document.createElement("span");
                    verEl.className = "sc-welcome-plugin-ver";
                    nameBox.appendChild(verEl);
                }
                verEl.textContent = `v${verTxt}`;
            };
            syncVerBadge();

            const statusEl = document.createElement("span");
            statusEl.className = "sc-welcome-plugin-status";
            statusEl.hidden = true;

            const sw = document.createElement("button");
            sw.type = "button";
            sw.className = "supercord-switch sc-welcome-switch";
            sw.setAttribute("role", "switch");
            const syncSwitchVisual = () => {
                const busy = Boolean(uiState.busyPlugins[plugin.id]);
                const active = plugin.installed && isPluginEnabledNative(plugin);
                sw.setAttribute("aria-checked", active ? "true" : "false");
                sw.setAttribute("aria-label", active ? t.welcomeDeactivateTip(plugin.name || plugin.id) : t.welcomeActivateTip(plugin.name || plugin.id));
                sw.disabled = busy || (!plugin.installed && !plugin.latestVersion && !getNativeBridge());
                card.classList.toggle("is-active", active);
            };
            syncSwitchVisual();

            sw.addEventListener("click", async () => {
                if (uiState.busyPlugins[plugin.id]) return;
                if (!plugin.installed) {
                    if (!getNativeBridge()?.installPlugin) return;
                    sw.disabled = true;
                    statusEl.hidden = false;
                    statusEl.className = "sc-welcome-plugin-status";
                    statusEl.textContent = t.welcomeInstalling;
                    await runPluginAction(plugin.id, "install");
                    const refreshed = uiState.plugins.find(p => normKey(p.id) === normKey(plugin.id)) || plugin;
                    plugin.installed = refreshed.installed;
                    plugin.installedVersion = refreshed.installedVersion;
                    plugin.enabled = refreshed.enabled;
                    if (refreshed.icon) {
                        plugin.icon = refreshed.icon;
                        const nextIcon = createPluginIconBadge(plugin, "welcome");
                        if (iconWrap.isConnected) {
                            iconWrap.replaceWith(nextIcon);
                            iconWrap = nextIcon;
                        }
                    }
                    syncVerBadge();
                    const err = uiState.pluginErrors[plugin.id];
                    if (err) {
                        statusEl.className = "sc-welcome-plugin-status is-error";
                        statusEl.textContent = String(err);
                    } else if (plugin.installed) {
                        statusEl.className = "sc-welcome-plugin-status is-ok";
                        statusEl.textContent = t.welcomeInstalledRestart;
                    }
                    syncSwitchVisual();
                    syncFinishButtonLabel();
                    return;
                }
                const next = sw.getAttribute("aria-checked") !== "true";
                plugin.enabled = next;
                triggerNativeToggle(plugin, next, null);
                syncSwitchVisual();
                syncFinishButtonLabel();
            });

            top.append(iconWrap, nameBox, sw);

            const desc = document.createElement("p");
            desc.className = "sc-welcome-plugin-desc";
            desc.textContent = copy.short;

            const foot = document.createElement("div");
            foot.className = "sc-welcome-plugin-foot";

            const viewBtn = document.createElement("button");
            viewBtn.type = "button";
            viewBtn.className = "sc-welcome-view-btn";
            viewBtn.title = t.welcomeViewTip;
            viewBtn.hidden = true;
            const playIcon = createSvgIcon("play");
            playIcon.setAttribute("width", "13");
            playIcon.setAttribute("height", "13");
            const viewTxt = document.createElement("span");
            viewTxt.textContent = t.welcomeViewBtn;
            viewBtn.append(playIcon, viewTxt);
            probeAndAttachPreviewBtn(plugin, viewBtn);

            foot.append(statusEl, viewBtn);
            card.append(top, desc, foot);
            attachCardTilt3D(card, 7);
            return card;
        };

        const renderWelcomeCards = ({ loading = false } = {}) => {
            cardsGrid.innerHTML = "";
            const corePlugins = uiState.plugins.filter(p => !p.external);
            const list = corePlugins.length > 0 ? corePlugins : uiState.plugins;

            if (!list.length) {
                const msg = document.createElement("p");
                msg.className = "sc-welcome-plugins-empty";
                msg.textContent = (loading || !hasFetchedInitialState) ? t.welcomeLoadingPlugins : t.welcomeNoPlugins;
                cardsGrid.appendChild(msg);
                return;
            }

            const renderedCards = list.map((plugin) => {
                const c = buildWelcomePluginCard(plugin);
                cardsGrid.appendChild(c);
                return c;
            });

            // Wait one frame so final layout rects are computed before sampling the Bezier arc
            requestAnimationFrame(() => {
                if (closing || !cardsGrid.isConnected) return;
                renderedCards.forEach((c, idx) => animateCardAlongCurve(c, idx));
            });
        };

        const revealPluginsShowcase = async () => {
            if (showingPlugins || closing) return;
            showingPlugins = true;

            // Stop intro timeline cleanly so nothing fights the showcase transition
            if (tl) {
                try { tl.kill(); } catch {}
                tl = null;
            }
            gsap.killTweensOf?.([savynBadge, ctaWrap, taglineEl, footerEl, footerAvLink, footerCopy]);

            skipBtn.hidden = true;
            skipBtn.style.display = "none";
            savynBadge.hidden = true;
            savynBadge.style.display = "none";
            savynBadge.style.opacity = "0";

            // Keep the bottom-left manifesto footer & same CTA button visible in-place
            ctaWrap.style.opacity = "1";
            ctaWrap.style.transform = "translate(-50%, 0)";
            ctaWrap.classList.add("is-ready");
            ctaLabel.textContent = t.welcomeDoneBtn;
            footerEl.style.opacity = "1";
            footerAvLink.style.opacity = "1";
            footerAvLink.style.transform = "scale(1)";
            footerCopy.style.opacity = "1";
            footerCopy.style.transform = "translate(0, 0)";
            if (!typewriterStarted) {
                startWelcomeTypewriter(t.welcomeFooterManifesto);
            }

            const pose = computeWelcomePose();
            pluginsStage.style.top = pose.showcaseStageTop;

            // Finish any mid-flight intro reveal cleanly, then shrink & lift logo + "SuperCord" + tagline together
            if (stage) {
                const st = stage.state;
                st.sReveal = 1;
                st.sShiftProgress = 1;
                st.sPulse = 0;
                st.goldMorph = 1;
                st.savynProgress.fill(0);
                st.supercordProgress.fill(1);
                st.discordReveal = 1;
                st.discordWaterMorph = 1;
                st.sSlosh = Math.min(st.sSlosh, 0.14);
                st.discordSlosh = Math.min(st.discordSlosh, 0.16);

                const targetPose = {
                    discordY: pose.showcaseDiscordY,
                    discordCustomScale: pose.showcaseDiscordScale,
                    wordY: pose.showcaseWordY,
                    wordCustomScale: pose.showcaseWordScale
                };
                if (reducedMotion) {
                    Object.assign(st, targetPose);
                    taglineEl.style.top = pose.showcaseTagTop;
                    gsap.set(taglineEl, { opacity: 1, scale: 0.92 });
                    try { stage.renderStatic(); } catch {}
                } else {
                    gsap.to(st, {
                        ...targetPose,
                        duration: 0.85,
                        ease: "power3.inOut"
                    });
                    gsap.to(taglineEl, {
                        top: pose.showcaseTagTop,
                        opacity: 1,
                        scale: 0.92,
                        duration: 0.85,
                        ease: "power3.inOut"
                    });
                }
            } else {
                taglineEl.style.top = pose.showcaseTagTop;
                taglineEl.style.opacity = "1";
                pluginsStage.style.top = "28%";
            }

            dialog.classList.add("sc-welcome-plugins-open");

            const markCurveDone = (count) => {
                if (reducedMotion || count <= 0) return;
                pluginsStage.classList.add("is-animating");
                const totalMs = 1080 + Math.max(0, count - 1) * 170 + 120;
                setTimeout(() => {
                    if (pluginsStage.isConnected) pluginsStage.classList.remove("is-animating");
                }, totalMs);
            };

            // Ensure plugin catalog is loaded before building cards if starting from empty state
            if (!uiState.plugins.length && getNativeBridge()?.checkUpdates) {
                pluginsStage.hidden = false;
                renderWelcomeCards({ loading: true });
                try {
                    const discovered = await getNativeBridge().checkUpdates({ force: false });
                    applyRemoteState(discovered);
                    if (!uiState.plugins.length) {
                        const forced = await getNativeBridge().checkUpdates({ force: true });
                        applyRemoteState(forced);
                    }
                } catch {}
                if (closing || !pluginsStage.isConnected) return;
                renderWelcomeCards();
                markCurveDone(cardsGrid.querySelectorAll(".sc-welcome-plugin-card").length);
            } else {
                pluginsStage.hidden = false;
                renderWelcomeCards();
                markCurveDone(cardsGrid.querySelectorAll(".sc-welcome-plugin-card").length);
                void refreshInitialState();
            }
        };

        ctaBtn.addEventListener("click", () => {
            if (showingPlugins) {
                void closeWelcome({ openSettings: true });
                return;
            }
            void revealPluginsShowcase();
        });
        skipBtn.addEventListener("click", () => { void closeWelcome({ restart: false }); });
        dialog.addEventListener("cancel", (ev) => {
            ev.preventDefault();
            if (activeVideoDialog) {
                disposeVideoDialog();
                return;
            }
            void closeWelcome({ restart: false });
        });

        // Exact choreography from docs/js/app.js playIntro() (crisp 400px avatar + dynamic vertical spacing)
        if (!stage) {
            savynBadge.style.opacity = "0";
            syncTaglinePosition();
            taglineEl.style.opacity = "1";
            ctaWrap.style.opacity = "1";
            ctaWrap.style.transform = "translate(-50%, 0)";
            ctaWrap.classList.add("is-ready");
            footerEl.style.opacity = "1";
            footerAvLink.style.opacity = "1";
            footerCopy.style.opacity = "1";
            startWelcomeTypewriter(t.welcomeFooterManifesto);
            ctaBtn.focus?.();
            return;
        }

        const s = stage.state;
        s.exitFade = 0;
        s.discordCustomScale = 1.0;
        s.wordCustomScale = 1.0;
        const initPose = computeWelcomePose();

        if (reducedMotion) {
            s.sReveal = 1;
            s.sShiftProgress = 1;
            s.sSlosh = 0.08;
            s.sPulse = 0;
            s.goldMorph = 1;
            s.wordY = initPose.introWordY;
            s.savynProgress.fill(0);
            s.supercordProgress.fill(1);
            s.discordReveal = 1;
            s.discordWaterMorph = 1;
            s.discordSlosh = 0.08;
            s.discordY = initPose.introDiscordY;
            stage.renderStatic();
            syncTaglinePosition();
            gsap.set(savynBadge, { opacity: 0, xPercent: -50, y: 0 });
            gsap.set(taglineEl, { opacity: 1, xPercent: -50, y: 0 });
            gsap.set(ctaWrap, { opacity: 1, xPercent: -50, y: 0 });
            gsap.set([footerEl, footerAvLink, footerCopy], { opacity: 1, x: 0, scale: 1 });
            manifestoLive.textContent = t.welcomeFooterManifesto;
            ctaWrap.classList.add("is-ready");
            ctaBtn.focus?.();
            return;
        }

        gsap.ticker?.lagSmoothing?.(300, 16);
        // Pre-compile WebGL shaders & prime the transmission FBO before starting frame 0
        try { stage.renderWarmup?.(); } catch {}
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        if (closing || !dialog.isConnected) return;

        stage.start();
        const pose = computeWelcomePose();
        syncTaglinePosition();
        s.wordY = pose.introWordY;
        s.goldMorph = 0;
        s.sReveal = 0;
        s.sShiftProgress = 0;
        s.sSlosh = 0.45;
        s.sPulse = 0;
        s.savynProgress.fill(0);
        s.supercordProgress.fill(0);
        s.discordReveal = 0;
        s.discordWaterMorph = 0;
        s.discordSlosh = 0;
        s.discordY = pose.introDiscordY;

        // Place crisp avatar badge centered cleanly above "Savyn" at current wordY
        const wVisH = 2 * 5.95 * Math.tan(18 * Math.PI / 180);
        const savynTopPct = Math.max(40, Math.min(62, (0.5 - ((pose.introWordY + 0.26 * (Number(s.wordScale) || 1)) / wVisH)) * 100));
        savynBadge.style.bottom = `calc(${(100 - savynTopPct).toFixed(1)}% + 20px)`;

        gsap.set(savynBadge, { opacity: 0, xPercent: -50, y: 16, scale: 0.9 });
        gsap.set(taglineEl, { opacity: 0, xPercent: -50, y: 12 });
        gsap.set(ctaWrap, { opacity: 0, xPercent: -50, y: 14 });
        gsap.set(footerEl, { opacity: 0 });
        gsap.set(footerAvLink, { opacity: 0, scale: 0.9 });
        gsap.set(footerCopy, { opacity: 0, x: -10 });

        tl = gsap.timeline();

        // Step A (0.0s -> 2.1s): crisp GitHub avatar + "creador:" + liquid "S" -> "Savyn"
        tl.to(savynBadge, { opacity: 1, y: 0, scale: 1, duration: 0.58, ease: "power3.out" }, 0.08)
            .to(s, { sReveal: 1, duration: 0.65, ease: "back.out(1.45)" }, 0.14)
            .to(s, { sSlosh: 0.12, duration: 0.7, ease: "power2.out" }, 0.42)
            .add(() => stage?.spawnSplash(0, pose.introWordY, 0.25, 8, 1.15, 0.62), 0.48)
            .to(s, { sShiftProgress: -1, sPulse: 0.8, sSlosh: 0.75, duration: 0.72, ease: "power3.out" }, 0.48)
            .to(s, { sPulse: 0, sSlosh: 0.1, duration: 0.5, ease: "power2.out" }, 0.9);

        s.savynProgress.forEach((_, idx) => {
            tl.to(s.savynProgress, { [idx]: 1, duration: 0.76, ease: "back.out(1.45)" }, 0.5 + idx * 0.068);
        });

        // Step B (1.95s -> 3.0s): avatar fades out, "avyn" collapses to "S", Blurple Discord enters
        tl.to(savynBadge, { opacity: 0, y: -16, scale: 0.92, duration: 0.44, ease: "power2.inOut" }, 1.95);
        for (let i = s.savynProgress.length - 1; i >= 0; i--) {
            tl.to(s.savynProgress, { [i]: 0, duration: 0.34, ease: "power2.in" }, 1.98 + (s.savynProgress.length - 1 - i) * 0.04);
        }
        tl.to(s, { sShiftProgress: 0, wordY: pose.introWordY, sPulse: 0.95, sSlosh: 0.88, duration: 0.68, ease: "power3.inOut" }, 2.1)
            .to(s, { sPulse: 0, sSlosh: 0.1, duration: 0.48, ease: "power2.out" }, 2.6)
            .to(s, { discordReveal: 1, duration: 0.62, ease: "back.out(1.25)" }, 2.34);

        // Step C (3.12s -> 4.77s): Sea water floods Discord from top-right with golden sparkles + "SuperCord"
        tl.add(() => stage?.spawnSplash(0.72, pose.introDiscordY + 0.50, 0.18, 12, 1.9, 1.25), 3.12)
            .to(s, { discordWaterMorph: 1, discordSlosh: 1.15, duration: 1.65, ease: "sine.inOut" }, 3.12)
            .to(s, { discordSlosh: 0.14, duration: 1.0, ease: "power2.out" }, 4.35)
            .to(s, { goldMorph: 1, duration: 1.05, ease: "power2.inOut" }, 3.18)
            .add(() => stage?.spawnSplash(0, pose.introWordY, 0.25, 10, 1.65, 0.82), 3.25)
            .to(s, { sShiftProgress: 1, sPulse: 0.9, sSlosh: 0.9, duration: 0.78, ease: "power3.out" }, 3.22)
            .to(s, { sPulse: 0, sSlosh: 0.1, duration: 0.55, ease: "power2.out" }, 3.82);

        s.supercordProgress.forEach((_, idx) => {
            tl.to(s.supercordProgress, { [idx]: 1, duration: 0.74, ease: "back.out(1.42)" }, 3.24 + idx * 0.052);
        });

        // Step D: Tagline rises beneath "SuperCord", button fades in, footer types manifesto
        tl.add(() => syncTaglinePosition(), 4.18)
            .to(taglineEl, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 4.22)
            .to(
                ctaWrap,
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.52,
                    ease: "power3.out",
                    onStart: () => {
                        ctaWrap.classList.add("is-ready");
                        ctaBtn.focus?.();
                    }
                },
                4.56
            )
            .to(footerEl, { opacity: 1, duration: 0.35, ease: "power2.out" }, 4.62)
            .to(footerAvLink, { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out" }, 4.66)
            .to(footerCopy, { opacity: 1, x: 0, duration: 0.36, ease: "power2.out" }, 4.78)
            .add(() => startWelcomeTypewriter(t.welcomeFooterManifesto), 4.86);
    }

    function start() {
        syncGlassModeClass();
        window.addEventListener("resize", () => syncPanelsFadeMask());
        normalizeEcosystemAuthors();
        if (document.body) {
            observer.observe(document.body, { childList: true, subtree: true });
            scheduleSync();
        } else {
            window.addEventListener("DOMContentLoaded", () => {
                ensureGlassOverridesLast();
                normalizeEcosystemAuthors();
                observer.observe(document.body, { childList: true, subtree: true });
                scheduleSync();
            }, { once: true });
        }
        // Check for updates in the background shortly after Discord starts and periodically
        // so the 10s bottom-right notification & auto-update work even during long sessions.
        ensureCachedAvatar();
        if (!uiState.welcomeShown && window.__SUPERCORD_WELCOME_ENGINE__) {
            void launchWelcomeOverlayIfNeeded();
        }
        setTimeout(() => { void refreshInitialState(); }, 3000);
        setInterval(() => {
            if (!uiState.checking && !uiState.updatingAll) {
                void runCheckUpdates(false);
            }
        }, UPDATE_CHECK_INTERVAL_MS);
        console.log(`[SuperCord Manager] UI v${uiState.version} (${uiState.lang}) inicializada.`);
    }

    start();
})();
