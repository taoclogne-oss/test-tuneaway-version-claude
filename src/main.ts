/* =====================================================================
   Tuneaway · point d'entrée.
   Écrans : Atlas · Bac · Platine · Shop · Collection
   Sources : Apple (extraits 30 s) · secours Deezer · MusicBrainz · Wikipédia · Discogs · NASA
   ===================================================================== */
import {MOVING} from "./app/move-in";   // EN PREMIER : arrivée depuis l'ancienne adresse (données du téléphone), avant toute lecture
import "./design/tokens.css";
import "./design/style.css";
import {applyPalette} from "./app/palette";
applyPalette();   // prototypes de couleurs (?palette=…), avant le premier affichage
import {applyVinyl} from "./features/platine/vinyl-style";
applyVinyl(undefined, undefined, true);     // pressage du disque (ph17:vinyl-style)
import {applyAccent} from "./app/accent";
applyAccent();     // couleur de l'appli (SET.accent), avant le premier affichage
import {applyLogo, adoptLogo} from "./core/logo";
import {isStandalone} from "./features/onboarding/install";
adoptLogo(isStandalone());
applyLogo();     // icône choisie (SET.logo) : liens lus à l'installation
import {initLang} from "./i18n/i18n";
import {start} from "./app/app";
import {guardBoot} from "./app/rescue";
import {loadArtists} from "./data/artistes";
import {needsWelcome} from "./features/onboarding/welcome";
/* langue (ph17:lang, sinon celle du téléphone) prête avant le premier écran ; en français, rien à charger.
   Sous surveillance : jamais d'écran vide (message « Relancer Tuneaway », relance au retour si l'écran est vide). */
/* artistes : attendus avant le premier écran (ils sont déjà sur le téléphone), 4 s au plus ; à la toute première visite, l'accueil n'attend pas */
if (!MOVING) guardBoot(() => {
  const arts = loadArtists(), wait = needsWelcome() && !location.hash ? null : Promise.race([arts, new Promise(r => setTimeout(r, 4000))]);
  return Promise.all([initLang().catch(() => {}), wait]).then(() => start());
});
