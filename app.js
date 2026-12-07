/* =====================================================================
   APPLI CFTC 92 : FONCTIONNEMENT
   Pas besoin de modifier ce fichier pour mettre à jour le contenu :
   les formations et les actus sont lues automatiquement sur cftc92.org.
   ===================================================================== */
{
const SITE = "https://cftc92.org";
const URL_APPLI = "https://cftc92.github.io/appli-cftc92/";
const API_FORMATIONS = SITE + "/?rest_route=/wp/v2/pages&slug=nos-formations&_fields=content";
const API_ACTUS = SITE + "/?rest_route=/wp/v2/posts&per_page=6&_fields=title,link,date";
const PAGE_FORMATIONS = SITE + "/index.php/nos-formations/";
const LIEU_FORMATION = "Union Départementale CFTC des Hauts-de-Seine, 61 Jardin Boieldieu, 92800 Puteaux";

/* Formations de secours (utilisées seulement si le site est injoignable au tout premier lancement) */
const FORMATIONS_SECOURS = [
  ["2027-01-12","2027-01-14","Initiation au droit du travail","Découverte","Les bases indispensables : contrat de travail, durée du travail, salaire, droits et obligations du salarié."],
  ["2027-02-09","2027-02-11","Formation initiale","Découverte","La première formation du militant CFTC : nos valeurs, le rôle du syndicat et les outils pour agir dans l'entreprise."],
  ["2027-03-09","2027-03-11","DS / RSS","Mandat","Pour les délégués syndicaux et représentants de section syndicale : missions, moyens d'action et préparation des négociations."],
  ["2027-04-13","2027-04-15","Exécution du contrat de travail","Expertise","Temps de travail, modification du contrat, absences, pouvoir de l'employeur."],
  ["2027-05-18","2027-05-20","Développer sa section","Mandat","Communication, accueil de nouveaux adhérents, vie de la section syndicale."],
  ["2027-06-15","2027-06-16","Conseiller du salarié","Mandat","Le rôle et les droits du conseiller pour accompagner le salarié lors de l'entretien préalable."],
  ["2027-09-14","2027-09-16","Formation initiale","Découverte","La première formation du militant CFTC : nos valeurs, le rôle du syndicat et les outils pour agir dans l'entreprise."],
  ["2027-10-12","2027-10-14","Élections professionnelles","Mandat","Protocole d'accord préélectoral, constitution des listes, campagne."],
  ["2027-11-23","2027-11-25","Rupture du contrat de travail","Expertise","Licenciement, rupture conventionnelle, démission."]
].map(([debut, fin, titre, niveau, resume]) => ({ debut, fin, titre, niveau, resume, lien: "" }));

const SYNDICATS = [
  { nom:"CFTC Métallurgie 92", local:true, cat:["industrie"], i:"engrenage", g:"g-bleu", fr:"Métallurgie dans les Hauts-de-Seine : automobile, aéronautique, mécanique, électronique, sidérurgie.", tel:"0981420277", mail:"contact@cftcme92.fr", site:"https://www.cftcme92.fr/", mots:"metallurgie metallurgiste automobile auto aeronautique aviation mecanique electronique siderurgie industrie usine ingenieur technicien ouvrier 3248" },
  { nom:"CFTC SICSTI Hauts-de-Seine", local:true, cat:["numerique"], i:"ordi", g:"g-violet", fr:"Branche Syntec / BETIC (IDCC 1486) : ingénierie, conseil, bureaux d'études, entreprises du numérique.", tel:"0972366248", mail:"secretariat@sicsti.fr", site:"https://cftc-sicsti.fr/", mots:"syntec betic 1486 informatique esn ssii conseil consultant ingenierie bureau etudes numerique developpeur digital evenementiel it software engineering consulting" },
  { nom:"CFTC FFP Syndicat 92", local:true, cat:["public"], i:"mairie", g:"g-bleu", fr:"Fonctionnaires, surtout de la fonction publique territoriale : communes, départements, régions.", tel:"0157408852", mail:"ffptcftc@gmail.com", site:"https://territoriaux-cftc92.fr/", mots:"fonctionnaire fonction publique territoriale territoriaux mairie commune ville departement region collectivite agent atsem police municipale civil servant" },
  { nom:"CFTC Santé Sociaux", cat:["sante"], i:"coeur", g:"g-rose", fr:"Santé, action sociale et médico-sociale, hôpital public, aide à domicile. Pour le secteur privé en Île-de-France : le SPIF.", tel:"0142585889", mail:"fede@cftc-santesociaux.fr", site:"https://www.cftc-santesociaux.fr/", site2:{ t:"SPIF", url:"https://www.spif-cftc.com/" }, mots:"sante hopital clinique infirmier infirmiere aide soignant medecin ehpad maison retraite medico social action sociale aide domicile handicap creche 51 fehap health hospital nurse salud" },
  { nom:"CFTC CSFV", cat:["commerce"], i:"sac", g:"g-jaune", fr:"Commerce alimentaire et non alimentaire, hôtellerie, restauration, services, agroalimentaire, forces de vente.", tel:"0146070432", mail:"contact@csfv.fr", site:"https://www.csfv.fr", mots:"commerce magasin supermarche hypermarche grande distribution vendeur vente caissier hotel hotellerie restaurant restauration cafe agroalimentaire services proprete nettoyage securite commercial retail shop" },
  { nom:"CFTC Banques", cat:["banque"], i:"euro", g:"g-vert", fr:"Banques, établissements financiers, caisses d'épargne, banques mutualistes et coopératives, bourse.", tel:"0783603272", mail:"federationbanques@cftc.fr", site:"https://www.cftcbanques.fr/", mots:"banque bancaire finance financier credit caisse epargne bourse conseiller bancaire bank banco" },
  { nom:"CFTC FGT Transports", cat:["transport"], i:"bus", g:"g-vert", fr:"Transports ferroviaire, aérien, maritime et fluvial, transports urbains, routier, services liés au transport.", tel:"0141485073", mail:"transports@cftc.fr", site:"https://www.cftc-transports.com", mots:"transport sncf cheminot rail train aerien avion aeroport maritime fluvial bus ratp metro tram routier chauffeur conducteur camion logistique driver" },
  { nom:"CFTC Média+", cat:["medias","numerique"], i:"micro", g:"g-ciel", fr:"Poste et télécoms, numérique, médias, audiovisuel, journalisme, édition, papier-carton.", tel:"0143902181", mail:"contact@cftcmediaplus.fr", site:"https://www.cftcmediaplus.fr", mots:"poste facteur telecom telecommunications operateur numerique media audiovisuel television radio journaliste presse edition livre papier carton imprimerie" },
  { nom:"CFTC Communication", cat:["medias"], i:"news", g:"g-ciel", fr:"Secteur de la communication.", tel:"0980768556", mail:"secretariat@fdcom-cftc.org", mots:"communication publicite agence marketing" },
  { nom:"CFTC CMTE", cat:["energie","industrie"], i:"eclair", g:"g-jaune", fr:"Chimie, pharmacie, mines, textile, énergie.", tel:"0144635879", mail:"secretariat@cftc-cmte.fr", mots:"chimie chimique pharmacie pharmaceutique laboratoire medicament mines textile habillement energie electricite gaz petrole edf engie nucleaire plasturgie" },
  { nom:"CFTC Bâti-Mat TP", cat:["btp"], i:"casque", g:"g-rose", fr:"Bâtiment, matériaux de construction, travaux publics.", tel:"0144857346", mail:"contact@cftcbtp.fr", site:"https://www.batimattp-cftc.fr", mots:"btp batiment construction chantier travaux publics materiaux macon architecture genie civil obra" },
  { nom:"CFTC Enseignement et Formation", cat:["education"], i:"ecole", g:"g-vert", fr:"Enseignement privé sous et hors contrat, enseignement supérieur privé, organismes de formation, CFA.", tel:"0184741400", mail:"enseignementetformation@cftc.fr", site:"https://www.cftc-fef.fr", mots:"enseignement ecole college lycee professeur enseignant prof formation formateur cfa apprentissage universite prive catholique teacher school" },
  { nom:"CFTC PSE", cat:["banque","public"], i:"bouclier", g:"g-violet", fr:"Protection sociale et emploi : Sécurité sociale, caisses de retraite, retraite complémentaire, France Travail.", tel:"0144970131", mail:"federation-pse@cftc.fr", site:"https://www.cftc-pse.fr/", mots:"securite sociale cpam caf urssaf assurance maladie retraite caisse agirc arrco france travail pole emploi protection sociale" },
  { nom:"CFTC SNACOS", cat:["banque","sante"], i:"bouclier", g:"g-violet", fr:"Cadres et personnels des organismes sociaux et mutualistes (rattaché à la PSE).", tel:"0144870848", mail:"cftcmutualite@protonmail.com", mots:"mutuelle mutualite mutualiste organisme social prevoyance cadre" },
  { nom:"CFTC Agri", cat:["agri"], i:"feuille", g:"g-vert", fr:"Agriculture, pêche, coopératives agricoles.", tel:"0140187096", mail:"accueil@cftcagri.fr", site:"https://www.cftcagri.fr", mots:"agriculture agricole agriculteur peche pecheur cooperative ferme viticulture vigne jardin paysage foret" },
  { nom:"Retraités (UDIR)", cat:["retraite"], i:"soleil", g:"g-jaune", fr:"Vous êtes à la retraite ? Rejoignez l'UDIR, structure associée à l'Union Départementale.", tel:"0981420277", mail:"contact@cftc92.fr", site:"https://cftc92.org/index.php/structure-associees/", mots:"retraite retraites retraitee senior udir pension retired jubilado" }
];
const SECTEURS = [["tous","gens"],["sante","coeur"],["industrie","engrenage"],["numerique","ordi"],["public","mairie"],["commerce","sac"],["transport","bus"],["banque","euro"],["education","ecole"],["btp","casque"],["medias","micro"],["energie","eclair"],["agri","feuille"],["retraite","soleil"]];
const CATS_DROITS = [["tous","livre"],["contrat","doc"],["temps","horloge"],["rupture","sortie"],["sante","coeur"],["vie","gens"]];
const SUJETS = [["s_licenciement","x"],["s_rupture","doc"],["s_salaire","euro"],["s_contrat","cle"],["s_harcelement","bouclier"],["s_sante","coeur"],["s_conges","horloge"],["s_autre","ampoule"]];
const SUJETS_FR = { s_licenciement:"Licenciement, rupture", s_rupture:"Rupture conventionnelle", s_salaire:"Salaire, primes, heures sup", s_contrat:"Contrat de travail", s_harcelement:"Harcèlement, discrimination", s_sante:"Santé, arrêt, inaptitude", s_conges:"Congés, temps de travail", s_autre:"Autre question" };

/* Par quoi êtes-vous concerné ? : thème → fiche, courriers, sujet du RDV */
const THEMES = [
  { k:"th_licenciement", i:"x", g:"g-rose", fiche:"licenciement", sujet:"s_licenciement" },
  { k:"th_rupture", i:"sortie", g:"g-rose", fiche:"rupture-conventionnelle", sujet:"s_rupture" },
  { k:"th_demission", i:"sortie", g:"g-jaune", fiche:"demission", courriers:["demission","demission_sp"], sujet:"s_licenciement" },
  { k:"th_conges", i:"plage", g:"g-jaune", fiche:"conges-payes", sujet:"s_conges" },
  { k:"th_heures", i:"horloge", g:"g-bleu", fiche:"heures-sup", sujet:"s_salaire" },
  { k:"th_maladie", i:"coeur", g:"g-vert", fiche:"arret-maladie", sujet:"s_sante" },
  { k:"th_harcelement", i:"bouclier", g:"g-violet", fiche:"harcelement", sujet:"s_harcelement" },
  { k:"th_essai", i:"sablier", g:"g-ciel", fiche:"periode-essai", sujet:"s_contrat" },
  { k:"th_parental", i:"bebe", g:"g-rose", courriers:["parental"], sujet:"s_conges" },
  { k:"th_formation", i:"ecole", g:"g-bleu", formations:true, courriers:["form_prive","form_public"] }
];

/* ---------------------------------------------------------------- outils */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ic = (n, flip) => `<svg class="i${flip ? " flip" : ""}"><use href="#i-${n}"/></svg>`;
const echap = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const sansAccent = (t) => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vibre = (ms = 8) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
const estIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const stock = {
  lire(k, d) { try { const v = localStorage.getItem("cftc92-" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  ecrire(k, v) { try { localStorage.setItem("cftc92-" + k, JSON.stringify(v)); } catch (e) {} }
};
const auj = new Date(); auj.setHours(0, 0, 0, 0);
const date = (s) => new Date(s + "T00:00:00");
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const jours = (d) => Math.round((d - auj) / 864e5);

/* ---------------------------------------------------------------- langues */
const LANGUES = ["fr", "en", "ar", "es"];
let langue = stock.lire("langue", null);
if (!LANGUES.includes(langue)) { const n = (navigator.language || "fr").slice(0, 2); langue = LANGUES.includes(n) ? n : "fr"; }
const t = (k, v) => { let s = (TEXTES[langue] && TEXTES[langue][k]) ?? TEXTES.fr[k] ?? k; if (v) for (const x in v) s = s.split("{" + x + "}").join(v[x]); if (langue === "fr") s = s.replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"); return s; };
const loc = () => langue === "ar" ? "ar-u-nu-latn" : langue;
const fmt = (d, o) => d.toLocaleDateString(loc(), o);
const moisCourt = (d) => fmt(d, { month: "short" }).replace(".", "");
const moisLong = (d) => fmt(d, { month: "long" });
const jourSem = (d) => fmt(d, { weekday: "short" });
const plage = (f) => {
  const a = f.d, b = f.df;
  if (a.getMonth() === b.getMonth()) return `${a.getDate()} – ${b.getDate()} ${moisLong(a)}`;
  return `${a.getDate()} ${moisCourt(a)} – ${b.getDate()} ${moisCourt(b)}`;
};
const dansTxt = (d) => { const n = jours(d); return n <= 0 ? t("auj") : n === 1 ? t("demain") : t("dans_j", { n }); };
const fiche = (id) => (window.DROITS || []).find((x) => x.id === id);
const ficheL = (f) => f[langue] || f.fr;

function appliquerTextes() {
  document.documentElement.lang = langue;
  document.documentElement.dir = langue === "ar" ? "rtl" : "ltr";
  $$("[data-t]").forEach((el) => { if (el.classList.contains("mots")) { el.dataset.txt = t(el.dataset.t); decouper(el); } else el.textContent = t(el.dataset.t); });
  $$("[data-th]").forEach((el) => el.innerHTML = t(el.dataset.th));
  $$("[data-tp]").forEach((el) => el.placeholder = t(el.dataset.tp));
  $$("[data-ta]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.ta)));
  const h = new Date().getHours();
  $("#salut").textContent = h < 5 || h >= 18 ? t("bonsoir") : t("bonjour");
  document.title = "CFTC Hauts-de-Seine";
}
function changerLangue(l) {
  langue = l; stock.ecrire("langue", l);
  appliquerTextes(); toutRendre();
  if (pageActuelle) { $("#mini-titre").textContent = t($("#p-" + pageActuelle).dataset.tt); }
  setTimeout(() => { placerPilule(); placerCurseurs(); }, 60);
}
$("#btn-langue").addEventListener("click", () => {
  vibre();
  ouvrirFeuille(`<h3>${t("choisir_langue")}</h3><div class="langues">${LANGUES.map((l) => `<button class="tap ${l === langue ? "on" : ""}" data-l="${l}" lang="${l}">${TEXTES[l].langue}<i>${l.toUpperCase()}</i></button>`).join("")}</div>`);
  $$("#feuille [data-l]").forEach((b) => b.addEventListener("click", () => { fermerFeuille(); changerLangue(b.dataset.l); }));
});

/* ---------------------------------------------------------------- toast, feuille */
let minuteurToast;
function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(minuteurToast); minuteurToast = setTimeout(() => el.classList.remove("on"), 2800); }
function ouvrirFeuille(html) { $("#feuille-contenu").innerHTML = html; $("#voile").classList.add("on"); $("#feuille").classList.add("on"); }
function fermerFeuille() { $("#voile").classList.remove("on"); $("#feuille").classList.remove("on"); }
$("#voile").addEventListener("click", fermerFeuille);

/* ---------------------------------------------------------------- animations */
let fileVu = [], minuteurVu;
const obs = "IntersectionObserver" in window ? new IntersectionObserver((entrees) => {
  entrees.forEach((e) => { if (e.isIntersecting) { fileVu.push(e.target); obs.unobserve(e.target); } });
  clearTimeout(minuteurVu);
  minuteurVu = setTimeout(() => { fileVu.forEach((el, k) => { el.style.setProperty("--d", Math.min(k, 8) * 70 + "ms"); el.classList.add("vu"); compter(el); }); fileVu = []; }, 16);
}, { rootMargin: "0px 0px -6% 0px" }) : null;
function observer(r) { $$(".rv", r).forEach((el) => { if (el.classList.contains("vu")) return; if (obs) obs.observe(el); else el.classList.add("vu"); }); }
function relancer(r) { $$(".rv", r).forEach((el) => { el.classList.remove("vu"); if (obs) { obs.unobserve(el); obs.observe(el); } else el.classList.add("vu"); }); }
function decouper(el) {
  const mots = (el.dataset.txt || el.textContent).trim().split(/\s+/);
  let p = mots.findIndex((m) => /[.!?]$/.test(m)); p = p >= 0 && p < mots.length - 1 ? p + 1 : 2;
  el.innerHTML = mots.map((m, k) => `<span class="m${el.id === "hero-titre" && k >= p ? " d" : ""}" style="--k:${k}">${echap(m)}</span>`).join(" ");
}
function compter(r) {
  const els = $$("[data-compte]", r); if (r.matches && r.matches("[data-compte]")) els.push(r);
  els.forEach((el) => {
    const fin = +el.dataset.compte; if (reduit || !fin) { el.textContent = fin; return; }
    const t0 = performance.now();
    const pas = (now) => { const p = Math.min((now - t0) / 1100, 1); el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  });
}
function confettis(n) {
  if (reduit) return;
  const cs = ["#0F3F93","#2669B2","#20B29E","#FBBB1D","#EA4F70","#7AB0D9"];
  for (let k = 0; k < n; k++) {
    const c = document.createElement("i"); c.className = "confetti";
    c.style.cssText = `left:${Math.random() * 100}vw;background:${cs[k % cs.length]};--dx:${(Math.random() - .5) * 180}px;--r:${Math.random() * 900}deg;animation-duration:${1.8 + Math.random() * 1.6}s;animation-delay:${Math.random() * .3}s;border-radius:${Math.random() > .5 ? "50%" : "3px"}`;
    document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
  }
}
document.addEventListener("pointerdown", (e) => {
  const el = e.target.closest(".tap"); if (!el || reduit) return;
  const r = el.getBoundingClientRect(), s = Math.max(r.width, r.height) * .6;
  const o = document.createElement("span"); o.className = "onde";
  o.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  el.appendChild(o); setTimeout(() => o.remove(), 650);
});
if (!reduit && matchMedia("(hover:hover)").matches) {
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest(".tuile"); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-3px)`;
  });
  document.addEventListener("pointerout", (e) => { const c = e.target.closest(".tuile"); if (c && !c.contains(e.relatedTarget)) c.style.transform = ""; });
}
if (!reduit) $("#particules").innerHTML = Array.from({ length: 14 }, () => `<i class="particule" style="left:${Math.random() * 100}%;--x:${(Math.random() - .5) * 60}px;width:${3 + Math.random() * 5}px;height:${3 + Math.random() * 5}px;animation-duration:${6 + Math.random() * 7}s;animation-delay:${Math.random() * 8}s"></i>`).join("");
setTimeout(() => $("#splash").classList.add("fini"), 1200);

/* ---------------------------------------------------------------- thème */
function appliquerTheme(th, x, y) {
  const faire = () => { document.documentElement.setAttribute("data-theme", th); $('meta[name="theme-color"]').content = th === "dark" ? "#081128" : "#0F3F93"; };
  if (document.startViewTransition && !reduit && x != null) {
    document.documentElement.style.setProperty("--vx", x + "px"); document.documentElement.style.setProperty("--vy", y + "px");
    document.startViewTransition(faire);
  } else faire();
}
$("#btn-theme").addEventListener("click", (e) => {
  vibre(12);
  const th = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  try { localStorage.setItem("cftc92-theme", th); } catch (er) {}
  const r = e.currentTarget.getBoundingClientRect();
  appliquerTheme(th, r.left + r.width / 2, r.top + r.height / 2);
});

/* ---------------------------------------------------------------- navigation */
const PAGES = ["accueil","formations","droits","juridique","syndicat","contact"];
const ALIAS = { courriers: ["droits", "v-courriers"], quiz: ["droits", "v-quiz"] };
let pageActuelle = null;
function placerPilule() {
  const b = $("nav button.on"), p = $("#pilule");
  if (!b) { p.style.opacity = 0; return; }
  p.style.opacity = 1; p.style.width = b.offsetWidth + "px"; p.style.transform = `translateX(${b.offsetLeft}px)`;
}
function placerCurseurs() { $$(".seg").forEach((s) => { const b = $("button.on", s), c = $(".curseur", s); if (b && c && b.offsetWidth) { c.style.width = b.offsetWidth + "px"; c.style.transform = `translateX(${b.offsetLeft - 4}px)`; } }); }
function afficher(h) {
  let page = h, volet = null;
  if (ALIAS[h]) [page, volet] = ALIAS[h];
  if (!PAGES.includes(page)) page = "accueil";
  const avant = PAGES.indexOf(pageActuelle), apres = PAGES.indexOf(page), meme = page === pageActuelle;
  if (!meme) {
    $$(".page").forEach((p) => p.classList.remove("active", "entre-d", "entre-g"));
    const el = $("#p-" + page); el.classList.add("active");
    if (pageActuelle && !reduit) { void el.offsetWidth; el.classList.add(apres >= avant ? "entre-d" : "entre-g"); }
    pageActuelle = page;
    $$(".mots", el).forEach(decouper);
    relancer(el);
    $$("nav button").forEach((b) => b.classList.toggle("on", b.dataset.p === page));
    document.body.classList.toggle("sur-hero", page === "accueil");
    $("#mini-titre").textContent = t(el.dataset.tt);
    placerPilule();
    setTimeout(() => { window.scrollTo(0, 0); majDefil(); }, 0);
  }
  if (page === "droits") ouvrirVolet("seg-droits", volet || "v-fiches");
  setTimeout(placerCurseurs, 30);
}
$$("nav button").forEach((b) => b.addEventListener("click", () => { vibre(); if (pageActuelle === b.dataset.p) window.scrollTo({ top: 0, behavior: "smooth" }); else location.hash = b.dataset.p; }));
window.addEventListener("hashchange", () => afficher(location.hash.slice(1)));
window.addEventListener("resize", () => { placerPilule(); placerCurseurs(); });

let dernierY = 0;
function majDefil() {
  const y = window.scrollY;
  $("#top").classList.toggle("solide", y > 24);
  if (y > dernierY + 4 && y > 300) $("#nav").classList.add("cache");
  if (y < dernierY - 4 || y < 300) $("#nav").classList.remove("cache");
  dernierY = y;
  if (pageActuelle === "accueil" && !reduit) { const c = $(".hero-contenu"); c.style.transform = `translateY(${y * .25}px)`; c.style.opacity = Math.max(0, 1 - y / 380); }
}
window.addEventListener("scroll", majDefil, { passive: true });

/* Segments */
function ouvrirVolet(segId, volet) {
  const seg = $("#" + segId); if (!seg) return;
  const b = volet ? $(`button[data-v="${volet}"]`, seg) : $("button.on", seg);
  $$("button", seg).forEach((x) => x.classList.toggle("on", x === b));
  $$("button", seg).forEach((x) => $("#" + x.dataset.v).classList.toggle("on", x === b));
  placerCurseurs();
  observer($("#" + b.dataset.v));
  if (b.dataset.v === "v-actus") chargerActus();
}
$$(".seg").forEach((seg) => $$("button", seg).forEach((b) => b.addEventListener("click", () => { vibre(); ouvrirVolet(seg.id, b.dataset.v); })));

/* ---------------------------------------------------------------- formations (lues sur le site) */
let formations = [], sourceForm = "secours";
const NIV_COUL = { "Découverte":["#3CC9B4","#14907F"], "Mandat":["#2669B2","#0F3F93"], "Expertise":["#F27A93","#EA4F70"] };
const coul = (n) => NIV_COUL[n] || ["#4F58A8","#2D336E"];
const inscriptionDefaut = (f) => `${PAGE_FORMATIONS}?session=${encodeURIComponent(`${f.d.getDate()}-${f.df.getDate()} ${f.d.toLocaleDateString("fr", { month: "long" })} ${f.d.getFullYear()} : ${f.titre}`)}#nf-inscription`;
function preparer(liste) {
  return liste.map((f) => ({ ...f, id: f.debut + "|" + f.titre, d: date(f.debut), df: date(f.fin) }))
    .filter((f) => !isNaN(f.d) && !isNaN(f.df) && f.df >= auj).sort((a, b) => a.d - b.d)
    .map((f) => ({ ...f, lien: f.lien || inscriptionDefaut(f) }));
}
const MOIS_FR = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
function lireFormationsSite(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const res = [];
  $$(".nc-ses", doc).forEach((s) => {
    try {
      const fin = s.getAttribute("data-fin"); const titre = ($("h3", s) || {}).textContent?.trim();
      const jours = ($(".nc-badge b", s) || {}).textContent || "", moisAn = ($(".nc-badge span", s) || {}).textContent || "";
      if (!fin || !titre) return;
      const m = sansAccent(moisAn).match(/([a-z]+)\s+(\d{4})/); const j1 = parseInt(jours, 10);
      const fd = date(fin);
      let mi = m ? MOIS_FR.map(sansAccent).indexOf(m[1]) : fd.getMonth(); let an = m ? +m[2] : fd.getFullYear();
      if (mi < 0) mi = fd.getMonth();
      let deb = new Date(an, mi, isNaN(j1) ? fd.getDate() : j1);
      if (deb > fd) deb = new Date(an, mi - 1, j1);
      const niveau = ($(".nf-cat", s) || {}).textContent?.trim() || "";
      const resume = $$("p", s).map((p) => p.textContent.trim()).find((x) => x && x !== niveau && !/inscription/i.test(x)) || "";
      const a = $("a[href*='session']", s);
      const lien = a ? new URL(a.getAttribute("href"), PAGE_FORMATIONS).href : "";
      res.push({ debut: iso(deb), fin, titre, niveau, resume, lien });
    } catch (e) {}
  });
  return res;
}
async function chargerFormations() {
  const cache = stock.lire("formations", null);
  if (cache && cache.length) { formations = preparer(cache); sourceForm = "cache"; } else formations = preparer(FORMATIONS_SECOURS);
  rendreFormationsTout();
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 9000);
    const r = await fetch(API_FORMATIONS, { signal: ctrl.signal }); if (!r.ok) throw 0;
    const data = await r.json(); const html = data && data[0] && data[0].content && data[0].content.rendered;
    if (!html) throw 0;
    const liste = lireFormationsSite(html);
    if (!liste.length) throw 0;
    stock.ecrire("formations", liste);
    formations = preparer(liste); sourceForm = "site";
    rendreFormationsTout();
  } catch (e) { /* on garde le cache ou la liste de secours */ }
  verifierRappels();
}
function rendreFormationsTout() { rendreFormations(); rendreCarrousel(); rendreMes(); }

let rappels = stock.lire("rappels", []), filtreForm = "toutes";
function rendreFiltres() {
  $("#filtres-form").innerHTML = ["toutes","Découverte","Mandat","Expertise"].map((n) => `<button class="${n === filtreForm ? "on" : ""}" data-n="${n}">${n === "toutes" ? t("toutes") : t("niv_" + n)}</button>`).join("");
  $$("#filtres-form button").forEach((b) => b.addEventListener("click", () => { vibre(); filtreForm = b.dataset.n; rendreFiltres(); rendreFormations(); }));
}
const nbJ = (f) => Math.round((f.df - f.d) / 864e5) + 1;
const nivTxt = (n) => TEXTES.fr["niv_" + n] ? t("niv_" + n) : n;
function rendreFormations() {
  const src = $("#source-form");
  src.className = "source-form" + (sourceForm === "site" ? "" : " cache");
  src.innerHTML = `<i></i>${sourceForm === "site" ? t("source_site") : t("source_cache")}`;
  const liste = formations.filter((f) => filtreForm === "toutes" || f.niveau === filtreForm);
  $("#liste-form").innerHTML = liste.length ? liste.map((f) => {
    const c = coul(f.niveau), n = jours(f.d), suivi = rappels.includes(f.id);
    return `<article class="form rv" style="--c:${c[1]};--cc:${c[1]}" data-id="${echap(f.id)}">
      <div class="bande"></div>
      <button class="tete" aria-expanded="false">
        <div class="cal"><small>${echap(moisCourt(f.d))}</small><b>${f.d.getDate()}</b><span>${echap(jourSem(f.d))}</span></div>
        <div style="flex:1"><span class="niv">${echap(nivTxt(f.niveau))}</span><h3 lang="fr">${echap(f.titre)}</h3>
          <div class="meta"><span>${ic("cal")}${echap(plage(f))}</span><span>${ic("horloge")}${t("n_jours", { n: nbJ(f) })}</span></div>
          <span class="compte-a-rebours">${n > 0 ? t("dans_j", { n: `<b data-compte="${n}">${n}</b>` }) : t("auj")}</span>
        </div>
        <span class="chev">${ic("bas")}</span>
      </button>
      <div class="corps"><div>
        ${f.resume ? `<p lang="fr">${echap(f.resume)}</p>` : ""}
        <p style="font-size:13px" lang="fr">${ic("pin").replace('class="i"', 'class="i" style="width:14px;height:14px;vertical-align:-2px"')} ${echap(LIEU_FORMATION)}</p>
        <div style="padding:10px 16px 0"><button class="btn btn-s tap" data-courrier-form="${echap(f.id)}" style="width:100%;padding:12px;font-size:14px">${ic("lettre")}${t("courrier_employeur")}</button></div>
      </div></div>
      <div class="boutons2">
        <a class="b-plein tap" href="${echap(f.lien)}" target="_blank" rel="noopener">${ic("check")}${t("inscrire")}</a>
        <button class="b-doux tap ${suivi ? "ok" : ""}" data-rappel="${echap(f.id)}">${ic("cloche")}${suivi ? t("rappel_ok") : t("rappeler")}</button>
      </div>
    </article>`;
  }).join("") : `<div class="vide">${ic("cal")}<div>${t("aucune_form")}</div><a class="btn btn-s tap" style="margin:14px auto 0;width:auto" href="${PAGE_FORMATIONS}" target="_blank" rel="noopener">${t("voir_site")}</a></div>`;
  $$("#liste-form .form").forEach((c) => $(".tete", c).addEventListener("click", () => { vibre(); const o = !c.classList.contains("open"); c.classList.toggle("open", o); $(".tete", c).setAttribute("aria-expanded", o); }));
  $$("#liste-form [data-rappel]").forEach((b) => b.addEventListener("click", () => ouvrirRappel(b.dataset.rappel)));
  $$("#liste-form [data-courrier-form]").forEach((b) => b.addEventListener("click", () => courrierPourFormation(b.dataset.courrierForm)));
  observer($("#liste-form"));
}
function rendreCarrousel() {
  const prochaines = formations.slice(0, 6);
  $("#carrousel").innerHTML = prochaines.length ? prochaines.map((f) => {
    const c = coul(f.niveau);
    return `<a class="evt-carte tap" style="background:linear-gradient(145deg,${c[0]},${c[1]})" href="#formations">
      <div class="haut"><div class="jour">${f.d.getDate()}<small>${echap(moisLong(f.d))}</small></div><span class="puce">${echap(dansTxt(f.d))}</span></div>
      <div><h3 lang="fr">${echap(f.titre)}</h3><p>${echap(nivTxt(f.niveau))} · ${t("n_jours", { n: nbJ(f) })}</p></div></a>`;
  }).join("") : `<div class="vide" style="flex:1">${ic("cal")}<div>${t("aucune_form")}</div></div>`;
  $("#points").innerHTML = prochaines.map((_, k) => `<i class="${k ? "" : "on"}"></i>`).join("");
}
$("#carrousel").addEventListener("scroll", () => {
  const c = $("#carrousel"), w = c.firstElementChild ? c.firstElementChild.offsetWidth + 12 : 1, k = Math.round(Math.abs(c.scrollLeft) / w);
  $$("#points i").forEach((p, j) => p.classList.toggle("on", j === k));
}, { passive: true });
function rendreMes() {
  const mes = formations.filter((f) => rappels.includes(f.id));
  $("#bloc-mes").hidden = !mes.length;
  $("#mes-formations").innerHTML = mes.map((f) => {
    const n = Math.max(jours(f.d), 0), ratio = Math.max(0, Math.min(1, 1 - n / 60));
    return `<div class="mes rv"><div class="blob b1"></div><div class="blob b3"></div>
      <div class="anneau"><svg viewBox="0 0 92 92"><circle class="fond" cx="46" cy="46" r="40"/><circle class="prog" cx="46" cy="46" r="40" data-ratio="${ratio}"/></svg>
        <div class="nb"><div><b data-compte="${n}">${n}</b><small>${n > 1 ? t("jours_restants") : t("jour_restant")}</small></div></div></div>
      <div><h3 lang="fr">${echap(f.titre)}</h3><p>${echap(plage(f))} ${f.d.getFullYear()}</p><a class="lien" href="#formations">${ic("cloche")}${t("rappel_lien")}</a></div></div>`;
  }).join("");
  setTimeout(() => $$("#mes-formations .prog").forEach((c) => { c.style.strokeDashoffset = 251.3 * (1 - +c.dataset.ratio); }), 400);
  observer($("#mes-formations"));
}

/* Rappels */
function ouvrirRappel(id) {
  vibre();
  const f = formations.find((x) => x.id === id); if (!f) return;
  const suivi = rappels.includes(id);
  ouvrirFeuille(`<h3>${t("rappel_t")}</h3><p class="sous" lang="fr">${echap(f.titre)} · ${echap(plage(f))}</p>
    <div class="choix">
      <button class="tap" data-act="cal"><div class="ic g-vert">${ic("cal")}</div><div><b>${t("cal_t")} <span class="reco">${t("conseille")}</span></b><small>${t("cal_s")}</small></div></button>
      <button class="tap" data-act="notif"><div class="ic g-bleu">${ic("cloche")}</div><div><b>${t("notif_t")}</b><small>${t("notif_s")}</small></div></button>
      <a class="tap" href="${googleAgenda(f)}" target="_blank" rel="noopener" data-act="google"><div class="ic" style="background:#4285F4">${ic("lien")}</div><div><b>${t("gagenda_t")}</b><small>${t("gagenda_s")}</small></div></a>
      ${suivi ? `<button class="tap" data-act="retirer"><div class="ic" style="background:var(--muted)">${ic("x")}</div><div><b>${t("retirer_t")}</b><small>${t("retirer_s")}</small></div></button>` : ""}
    </div>`);
  $$("#feuille [data-act]").forEach((b) => b.addEventListener("click", () => {
    const a = b.dataset.act;
    if (a === "cal") { telechargerIcs(f); suivre(f, t("t_ajoute")); }
    if (a === "notif") demanderNotif(f);
    if (a === "google") suivre(f, t("t_ajoute"));
    if (a === "retirer") { rappels = rappels.filter((x) => x !== id); stock.ecrire("rappels", rappels); fermerFeuille(); rendreFormations(); rendreMes(); toast(t("t_retire")); }
  }));
}
function suivre(f, msg) {
  if (!rappels.includes(f.id)) { rappels.push(f.id); stock.ecrire("rappels", rappels); confettis(30); }
  fermerFeuille(); rendreFormations(); rendreMes(); toast(msg); vibre([10, 40, 10]);
}
const ymd = (d) => iso(d).replace(/-/g, "");
function telechargerIcs(f) {
  const lend = new Date(f.df); lend.setDate(lend.getDate() + 1);
  const now = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//CFTC 92//Appli//FR","CALSCALE:GREGORIAN","BEGIN:VEVENT",
    `UID:${ymd(f.d)}-${sansAccent(f.titre).replace(/[^a-z0-9]+/g, "-")}@cftc92.org`, `DTSTAMP:${now}`, `DTSTART;VALUE=DATE:${ymd(f.d)}`, `DTEND;VALUE=DATE:${ymd(lend)}`,
    `SUMMARY:Formation CFTC : ${f.titre}`, `LOCATION:${LIEU_FORMATION.replace(/,/g, "\\,")}`, "DESCRIPTION:Accueil à 9h\\, fin à 17h. Contact : 09 81 42 02 77",
    "BEGIN:VALARM","TRIGGER:-P7D","ACTION:DISPLAY","DESCRIPTION:Votre formation CFTC commence dans 7 jours","END:VALARM",
    "BEGIN:VALARM","TRIGGER:-PT15H","ACTION:DISPLAY","DESCRIPTION:Votre formation CFTC commence demain à 9h","END:VALARM",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
  try {
    if (estIOS) { location.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics); return; }
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = document.createElement("a"); a.href = url; a.download = `formation-cftc-${ymd(f.d)}.ics`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  } catch (e) {}
}
function googleAgenda(f) {
  const lend = new Date(f.df); lend.setDate(lend.getDate() + 1);
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("Formation CFTC : " + f.titre) +
    `&dates=${ymd(f.d)}/${ymd(lend)}&location=` + encodeURIComponent(LIEU_FORMATION) + "&details=" + encodeURIComponent("Accueil à 9h, fin à 17h.");
}
async function demanderNotif(f) {
  let ok = false;
  try { if ("Notification" in window) ok = (await Notification.requestPermission()) === "granted"; } catch (e) {}
  suivre(f, ok ? t("t_note") : t("t_ajoute"));
}
function verifierRappels() {
  const deja = stock.lire("notifies", []);
  formations.filter((f) => rappels.includes(f.id)).forEach((f) => {
    const n = jours(f.d); if (n < 0 || n > 7 || deja.includes(f.id + n)) return;
    const msg = n === 0 ? t("notif_auj") : n === 1 ? t("notif_demain") : t("notif_n", { n });
    toast(`${f.titre} : ${msg}`);
    if ("Notification" in window && Notification.permission === "granted") {
      const titre = t("notif_titre") + " : " + f.titre, opts = { body: msg, icon: "icones/icone-192.png", badge: "icones/icone-192.png", tag: f.id };
      const simple = () => { try { new Notification(titre, opts); } catch (e) {} };
      if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then((r) => r.showNotification(titre, opts)).catch(simple); else simple();
    }
    deja.push(f.id + n); stock.ecrire("notifies", deja);
  });
}

/* Actus */
let actusChargees = false;
async function chargerActus() {
  if (actusChargees) return; actusChargees = true;
  const zone = $("#liste-actus");
  zone.innerHTML = '<div class="squelette"></div><div class="squelette"></div><div class="squelette"></div>';
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 8000);
    const r = await fetch(API_ACTUS, { signal: ctrl.signal }); if (!r.ok) throw 0;
    const posts = await r.json(); if (!Array.isArray(posts) || !posts.length) throw 0;
    zone.innerHTML = posts.map((p) => { const d = new Date(p.date), tmp = document.createElement("div"); tmp.innerHTML = p.title.rendered;
      return `<a class="actu tap rv" href="${echap(p.link)}" target="_blank" rel="noopener"><small>${echap(fmt(d, { day: "numeric", month: "long", year: "numeric" }))}</small><h3 lang="fr">${echap(tmp.textContent)}</h3></a>`; }).join("");
  } catch (e) {
    actusChargees = false;
    zone.innerHTML = `<a class="actu tap rv" href="${SITE}" target="_blank" rel="noopener"><small>${navigator.onLine ? "cftc92.org" : t("hors_co")}</small><h3>${t("actus_vide")}</h3></a>`;
  }
  observer(zone);
}

/* ---------------------------------------------------------------- Par quoi êtes-vous concerné ? */
function rendreThemes() {
  $("#themes").innerHTML = THEMES.map((th, k) => `<button class="theme-btn tap rv" data-k="${k}"><div class="ic ${th.g}">${ic(th.i)}</div><span>${t(th.k)}</span></button>`).join("");
  $$("#themes [data-k]").forEach((b) => b.addEventListener("click", () => ouvrirTheme(THEMES[+b.dataset.k])));
  observer($("#themes"));
}
function ouvrirTheme(th) {
  vibre();
  const items = [];
  if (th.fiche && fiche(th.fiche)) items.push(`<button class="tap" data-go="fiche"><div class="ic g-violet">${ic("livre")}</div><div><b>${t("r_fiche")} : ${echap(ficheL(fiche(th.fiche)).titre)}</b><small>${t("r_fiche_s")}</small></div></button>`);
  if (th.formations) items.push(`<button class="tap" data-go="formations"><div class="ic g-jaune">${ic("ecole")}</div><div><b>${t("r_formations")}</b><small>${t("r_formations_s")}</small></div></button>`);
  (th.courriers || []).forEach((c) => { const L = COURRIERS.find((x) => x.id === c); items.push(`<button class="tap" data-go="courrier" data-c="${c}"><div class="ic g-vert">${ic("lettre")}</div><div><b>${t("r_courrier")} : ${t(L.k)}</b><small>${t(L.k + "_s")}</small></div></button>`); });
  items.push(`<button class="tap" data-go="rdv"><div class="ic g-rose">${ic("balance")}</div><div><b>${t("r_rdv")}</b><small>${t("r_rdv_s")}</small></div></button>`);
  ouvrirFeuille(`<h3>${t(th.k)}</h3><p class="sous">${t("theme_s")}</p><div class="choix">${items.join("")}</div>`);
  $$("#feuille [data-go]").forEach((b) => b.addEventListener("click", () => {
    fermerFeuille(); const g = b.dataset.go;
    if (g === "fiche") setTimeout(() => ouvrirArticle(th.fiche), 250);
    if (g === "formations") location.hash = "formations";
    if (g === "courrier") setTimeout(() => ouvrirCourrier(b.dataset.c), 250);
    if (g === "rdv") { sujetVoulu = th.sujet || "s_autre"; if (location.hash === "#juridique") appliquerSujetVoulu(); else location.hash = "juridique"; }
  }));
}

/* ---------------------------------------------------------------- Mes droits : fiches */
let filtreDroits = "tous";
function rendrePucesDroits() {
  $("#puces-droits").innerHTML = CATS_DROITS.map(([id, i]) => `<button class="${id === filtreDroits ? "on" : ""}" data-id="${id}">${ic(i)}${t("cat_" + id)}</button>`).join("");
  $$("#puces-droits button").forEach((b) => b.addEventListener("click", () => { vibre(); filtreDroits = b.dataset.id; rendrePucesDroits(); rendreDroits(); }));
}
const carteArt = (a) => { const L = ficheL(a); return `<button class="art tap rv" data-art="${a.id}"><div class="ic ${a.g}">${ic(a.i)}</div><div><small>${t("cat_" + a.cat)}<i></i>${t("min", { n: a.min })}</small><h3>${echap(L.titre)}</h3><p>${echap(L.chapo)}</p></div></button>`; };
function rendreDroits() {
  const q = $("#q-droits").value, mots = sansAccent(q).split(/\s+/).filter(Boolean);
  $("#chercher-droits").classList.toggle("plein", !!q);
  const res = DROITS.filter((a) => (filtreDroits === "tous" || a.cat === filtreDroits) && mots.every((m) => sansAccent(JSON.stringify(ficheL(a)) + " " + JSON.stringify(a.fr)).includes(m)));
  let html = "";
  if (res.length && !q && filtreDroits === "tous") {
    const u = res[0], L = ficheL(u);
    html += `<a class="une tap rv" href="#droits" data-art="${u.id}"><div class="blob b1"></div><div class="blob b3"></div><small>${t("une")}</small><h3>${echap(L.titre)}</h3><p>${echap(L.chapo)}</p><span class="lire">${t("lire")} ${ic("fl", 1)}</span></a>`;
    html += res.slice(1).map(carteArt).join("");
  } else html = res.map(carteArt).join("");
  $("#liste-droits").innerHTML = html || `<div class="vide rv">${ic("loupe")}<div>${t("aucune_fiche", { q: echap(q) })}<br><a href="#juridique" style="color:var(--accent);font-weight:700">${t("poser")}</a></div></div>`;
  $$("#liste-droits [data-art]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); ouvrirArticle(b.dataset.art); }));
  observer($("#liste-droits"));
}

/* Panneau plein écran (fiches et courriers) */
function ouvrirPanneau(titre, html) {
  $("#lect-mini").textContent = titre;
  $("#lect-contenu").innerHTML = html;
  $$("#lect-contenu .mots").forEach(decouper);
  const l = $("#lecteur"); l.scrollTop = 0; l.classList.add("on"); document.body.style.overflow = "hidden";
  try { history.pushState({ panneau: 1 }, "", location.hash || "#droits"); } catch (e) {}
  setTimeout(() => $$("#lect-contenu .rv").forEach((el, k) => { el.style.setProperty("--d", Math.min(k, 6) * 80 + 150 + "ms"); el.classList.add("vu"); }), 50);
}
function fermerPanneau(sansRetour) {
  $("#lecteur").classList.remove("on"); document.body.style.overflow = "";
  if (!sansRetour && history.state && history.state.panneau) history.back();
}
$("#lect-fermer").addEventListener("click", () => { vibre(); fermerPanneau(); });
window.addEventListener("popstate", () => { if ($("#lecteur").classList.contains("on")) { $("#lecteur").classList.remove("on"); document.body.style.overflow = ""; } });
$("#lecteur").addEventListener("scroll", () => {
  const l = $("#lecteur"), p = l.scrollTop / Math.max(1, l.scrollHeight - l.clientHeight);
  $("#lect-prog").style.width = p * 100 + "%"; $("#lect-barre").classList.toggle("solide", l.scrollTop > 80);
}, { passive: true });

function ouvrirArticle(id) {
  const a = fiche(id); if (!a) return; vibre();
  const L = ficheL(a);
  const courriers = THEMES.filter((th) => th.fiche === id && th.courriers).flatMap((th) => th.courriers);
  ouvrirPanneau(L.titre, `<div class="lect-tete"><div class="ic ${a.g}">${ic(a.i)}</div><small>${t("cat_" + a.cat)} · ${t("min", { n: a.min })}</small><h1 class="mots" data-txt="${echap(L.titre)}"></h1><p class="chapo">${echap(L.chapo)}</p></div>
    <div class="lect-corps">
      ${L.chiffre ? `<div class="chiffre rv"><b>${echap(L.chiffre.n)}</b><span>${echap(L.chiffre.t)}</span></div>` : ""}
      ${L.blocs.map((b, k) => `<section class="rv"><h4><i>${k + 1}</i>${echap(b.h)}</h4>${b.p ? `<p>${echap(b.p)}</p>` : `<ul>${b.l.map((x) => `<li>${echap(x)}</li>`).join("")}</ul>`}</section>`).join("")}
      ${courriers.map((c) => { const C = COURRIERS.find((x) => x.id === c); return `<button class="lettre-carte tap rv" data-c="${c}" style="margin-top:14px"><div class="ic g-vert">${ic("lettre")}</div><div><small>${t("r_courrier")}</small><h3>${t(C.k)}</h3></div></button>`; }).join("")}
      <div class="avert rv" style="margin-top:14px">${ic("info")}<span>${t("avert")}</span></div>
      <div class="lect-cta rv"><h3>${t("cas_t")}</h3><p>${t("cas_s")}</p><a class="btn btn-p tap brille" href="#juridique" id="lect-rdv">${t("prendre_rdv")} ${ic("fl", 1)}</a>
      <a class="source" href="https://code.travail.gouv.fr/recherche?q=${encodeURIComponent(a.q)}" target="_blank" rel="noopener">${ic("lien")}${t("savoir_plus")}</a></div>
    </div>`);
  $("#lect-rdv").addEventListener("click", () => fermerPanneau(true));
  $$("#lect-contenu .avert a").forEach((x) => x.addEventListener("click", () => fermerPanneau(true)));
  $$("#lect-contenu [data-c]").forEach((b) => b.addEventListener("click", () => ouvrirCourrier(b.dataset.c)));
}

/* ---------------------------------------------------------------- Courriers (modèles de cftc92.org) */
const W = SITE + "/wp-content/uploads/2026/10/";
const ENTETE = ["nom","adresse","cpville","tel","mail"];
const COURRIERS = [
  { id:"parental", k:"c_parental", cat:"cat_c_perso", i:"bebe", g:"g-rose", word:W + "Conge-parental-CFTC92.docx",
    champs:[["naissance","date"],["temps","select",["temps_plein","temps_partiel"]],["heures","number"],["debut","date"],["mois","number"]] },
  { id:"demission", k:"c_demission", cat:"cat_c_fin", i:"sortie", g:"g-jaune", word:W + "Demission-CFTC92.docx",
    champs:[["fonction","text"],["entree","date"],["base","select",["base_contrat","base_cc","base_accord"]],["preavis","text"]] },
  { id:"demission_sp", k:"c_demission_sp", cat:"cat_c_fin", i:"sortie", g:"g-jaune", word:W + "Demission-sans-preavis-CFTC92.docx",
    champs:[["fonction","text"],["entree","date"],["base","select",["base_contrat","base_cc","base_accord"]],["preavis","text"]] },
  { id:"form_prive", k:"c_form_prive", cat:"cat_c_form", i:"ecole", g:"g-bleu", word:W + "Conge-formation-syndicale-prive-CFTC92.docx", dir:true,
    champs:[["debut","date"],["fin","date"],["nbjours","number"],["orga","text"]] },
  { id:"form_public", k:"c_form_public", cat:"cat_c_form", i:"mairie", g:"g-violet", word:W + "Conge-formation-syndicale-public-CFTC92.docx", public:true,
    champs:[["grade","text"],["debut","date"],["fin","date"],["intitule","text"],["orga","text"],["versant","select",["v_etat","v_terr","v_hosp"]]] }
];
const LIB = { nom:"f_nom", adresse:"f_adresse", cpville:"f_cpville", tel:"f_tel", mail:"f_mail", entreprise:"f_entreprise", admin:"f_admin", service:"f_service", destinataire:"f_destinataire", adr_emp:"f_adr_emp", cp_emp:"f_cp_emp", ville:"f_ville", date:"f_date", envoi:"f_envoi", civ:"f_civ",
  fonction:"f_fonction", entree:"f_entree", base:"f_base", preavis:"f_preavis", naissance:"f_naissance", temps:"f_temps", heures:"f_heures", debut:"f_debut", mois:"f_mois", fin:"f_fin", intitule:"f_intitule", orga:"f_orga", nbjours:"f_nbjours", grade:"f_grade", versant:"f_versant" };
/* Valeurs françaises insérées dans la lettre */
const FR = { temps_plein:"à temps plein", temps_partiel:"à temps partiel", base_contrat:"mon contrat de travail", base_cc:"la convention collective", base_accord:"l'accord applicable",
  envoi_lrar:"Lettre recommandée avec accusé de réception", envoi_main:"Lettre remise en main propre contre décharge",
  civ_mme:"Madame", civ_m:"Monsieur", civ_dir_f:"Madame la Directrice", civ_dir_m:"Monsieur le Directeur",
  v_etat:"décret n° 84-474 du 15 juin 1984 (fonction publique de l'État)", v_terr:"décret n° 85-552 du 22 mai 1985 (fonction publique territoriale)", v_hosp:"décret n° 88-676 du 6 mai 1988 (fonction publique hospitalière)" };
let valeurs = {};
function rendreCourriers() {
  $("#liste-courriers").innerHTML = COURRIERS.map((c) => `<button class="lettre-carte tap rv" data-c="${c.id}"><div class="ic ${c.g}">${ic(c.i)}</div><div><small>${t(c.cat)}</small><h3>${t(c.k)}</h3><p>${t(c.k + "_s")}</p></div></button>`).join("");
  $$("#liste-courriers [data-c]").forEach((b) => b.addEventListener("click", () => ouvrirCourrier(b.dataset.c)));
  observer($("#liste-courriers"));
}
function champHtml(k, type, opts) {
  const v = valeurs[k] ?? "";
  if (type === "select") return `<div class="champ"><label>${t(LIB[k])}</label><select data-k="${k}">${opts.map((o) => `<option value="${o}" ${v === o ? "selected" : ""}>${t(o)}</option>`).join("")}</select></div>`;
  return `<div class="champ"><label>${t(LIB[k])}</label><input data-k="${k}" type="${type}" value="${echap(v)}" ${type === "number" ? 'inputmode="numeric" min="0"' : ""} ${["tel","mail","cpville","cp_emp"].includes(k) ? 'dir="ltr"' : ""}></div>`;
}
function ouvrirCourrier(id, pre) {
  const c = COURRIERS.find((x) => x.id === id); if (!c) return; vibre();
  valeurs = { date: iso(new Date()), envoi: "envoi_lrar", civ: c.dir ? "civ_dir_m" : "civ_m", temps: "temps_plein", base: "base_contrat", versant: "v_terr", ...(pre || {}) };
  c.champs.forEach(([k, type, opts]) => { if (type === "select" && !valeurs[k]) valeurs[k] = opts[0]; });
  const employeur = c.public ? [["admin","text"],["service","text"],["adr_emp","text"],["cp_emp","text"]] : [["entreprise","text"],["destinataire","text"],["adr_emp","text"],["cp_emp","text"]];
  const civOpts = c.dir ? ["civ_dir_m","civ_dir_f"] : ["civ_m","civ_mme"];
  ouvrirPanneau(t(c.k), `<div class="lect-tete"><div class="ic ${c.g}">${ic(c.i)}</div><small>${t(c.cat)}</small><h1 class="mots" data-txt="${echap(t(c.k))}"></h1><p class="chapo">${t(c.k + "_s")}</p></div>
    <div class="lect-corps">
      <p class="note-fr rv">${ic("info")}<span>${t("courriers_intro")} ${langue !== "fr" ? t("courrier_fr") : ""}</span></p>
      <div class="groupe rv"><h4><i>1</i>${t("vos_infos")}</h4>${ENTETE.map((k) => champHtml(k, k === "mail" ? "email" : k === "tel" ? "tel" : "text")).join("")}</div>
      <div class="groupe rv"><h4><i>2</i>${t("employeur")}</h4>${employeur.map(([k, ty]) => champHtml(k, ty)).join("")}${champHtml("civ", "select", civOpts)}</div>
      <div class="groupe rv"><h4><i>3</i>${t("la_demande")}</h4>${c.champs.map(([k, ty, o]) => champHtml(k, ty, o)).join("")}${champHtml("ville", "text")}${champHtml("date", "date")}${champHtml("envoi", "select", ["envoi_lrar","envoi_main"])}</div>
      <h2 class="rv" style="margin-top:22px">${t("apercu")}</h2>
      <div class="feuille-papier rv" id="papier" lang="fr"></div>
      <div class="barre-actions">
        <button class="principal tap" id="l-copier">${ic("copie")}${t("copier")}</button>
        <a class="tap" id="l-mail" href="#">${ic("mail")}${t("mail")}</a>
        <button class="tap" id="l-print">${ic("imprimer")}${t("imprimer")}</button>
        <a class="tap" href="${c.word}" target="_blank" rel="noopener">${ic("telecharger")}${t("word")}</a>
      </div>
    </div>`);
  const maj = () => { const txt = texteLettre(c, true); $("#papier").innerHTML = txt; $("#l-mail").href = "mailto:?subject=" + encodeURIComponent(objetLettre(c)) + "&body=" + encodeURIComponent(texteLettre(c, false)); };
  $$("#lect-contenu [data-k]").forEach((el) => el.addEventListener("input", () => { valeurs[el.dataset.k] = el.value; maj(); }));
  maj();
  $("#l-copier").addEventListener("click", async () => {
    vibre();
    try { await navigator.clipboard.writeText(texteLettre(c, false)); toast(t("copie_ok")); confettis(20); }
    catch (e) { const r = document.createRange(); r.selectNodeContents($("#papier")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  });
  $("#l-print").addEventListener("click", () => { $("#impression").textContent = texteLettre(c, false); try { window.print(); } catch (e) {} });
}
function courrierPourFormation(id) {
  const f = formations.find((x) => x.id === id); if (!f) return;
  ouvrirFeuille(`<h3>${t("courrier_employeur")}</h3><p class="sous" lang="fr">${echap(f.titre)}</p><div class="choix">
    <button class="tap" data-c="form_prive"><div class="ic g-bleu">${ic("ecole")}</div><div><b>${t("c_form_prive")}</b><small>${t("c_form_prive_s")}</small></div></button>
    <button class="tap" data-c="form_public"><div class="ic g-violet">${ic("mairie")}</div><div><b>${t("c_form_public")}</b><small>${t("c_form_public_s")}</small></div></button></div>`);
  $$("#feuille [data-c]").forEach((b) => b.addEventListener("click", () => {
    fermerFeuille();
    setTimeout(() => ouvrirCourrier(b.dataset.c, { debut: iso(f.d), fin: iso(f.df), nbjours: String(nbJ(f)), intitule: f.titre, orga: LIEU_FORMATION }), 250);
  }));
}
const dateFr = (s) => { if (!s) return ""; const d = date(s); return isNaN(d) ? s : d.toLocaleDateString("fr", { day: "numeric", month: "long", year: "numeric" }); };
function objetLettre(c) {
  return { parental:"Demande de congé parental d'éducation", demission:"Démission", demission_sp:"Démission et demande de dispense de préavis", form_prive:"Demande de congé de formation économique, sociale, environnementale et syndicale", form_public:"Demande de congé de formation syndicale" }[c.id];
}
function texteLettre(c, html) {
  const V = (k, lib) => {
    let v = valeurs[k]; if (v && FR[v]) v = FR[v];
    if (["date","entree","naissance","debut","fin"].includes(k)) v = dateFr(v);
    if (v && String(v).trim()) return html ? echap(v) : v;
    const p = "[" + TEXTES.fr[LIB[k]] + "]";
    return html ? `<mark>${echap(p)}</mark>` : p;
  };
  const civ = V("civ");
  const tete = c.public
    ? [V("nom"), V("adresse"), V("cpville"), V("tel"), V("mail"), "", V("admin"), V("service"), V("adr_emp"), V("cp_emp")]
    : [V("nom"), V("adresse"), V("cpville"), V("tel"), V("mail"), "", V("entreprise"), "À l'attention de " + V("destinataire"), V("adr_emp"), V("cp_emp")];
  let corps = "";
  if (c.id === "parental") {
    const temps = valeurs.temps === "temps_partiel" ? `à temps partiel, à raison de ${V("heures")} heures par semaine` : "à temps plein";
    corps = `À la suite de la naissance (ou de l'arrivée au foyer) de mon enfant le ${V("naissance")}, je souhaite bénéficier d'un congé parental d'éducation ${temps}, conformément aux dispositions du Code du travail.\n\nCe congé débuterait le ${V("debut")}, pour une durée de ${V("mois")} mois. Je vous rappelle que la durée initiale de ce congé ne peut excéder un an.\n\nJe vous prie d'agréer, ${civ}, l'expression de mes salutations distinguées.`;
  }
  if (c.id === "demission") corps = `Je vous informe par la présente de ma décision de démissionner de mon poste de ${V("fonction")}, que j'occupe depuis le ${V("entree")} au sein de votre entreprise.\n\nJ'ai bien noté que ${V("base")} prévoit un préavis de ${V("preavis")}.\n\nÀ l'issue de mon dernier jour de travail, je vous remercie de bien vouloir me remettre mon reçu pour solde de tout compte, mon certificat de travail et mon attestation France Travail.\n\nJe vous prie d'agréer, ${civ}, l'expression de mes salutations distinguées.`;
  if (c.id === "demission_sp") corps = `Par la présente, je vous informe de ma décision de démissionner de mon poste de ${V("fonction")}, que j'occupe depuis le ${V("entree")} au sein de votre entreprise.\n\n${V("base").replace(/^./, (x) => x.toUpperCase())} prévoit un préavis de ${V("preavis")}. Je vous demande toutefois de bien vouloir m'en dispenser, afin que mon contrat prenne fin à la date de réception de ce courrier. Je vous remercie de me confirmer votre accord sur cette dispense.\n\nÀ l'issue de mon dernier jour de travail, je vous remercie de bien vouloir me remettre mon reçu pour solde de tout compte, mon certificat de travail et mon attestation France Travail.\n\nJe vous prie d'agréer, ${civ}, l'expression de mes salutations distinguées.`;
  if (c.id === "form_prive") corps = `Je sollicite votre accord pour m'absenter du ${V("debut")} au ${V("fin")}, afin de suivre une formation de ${V("nbjours")} jours dans le cadre du congé de formation économique, sociale, environnementale et syndicale, prévu par les articles L.2145-1 et suivants et R.2145-4 du Code du travail.\n\nJe vous demande également le maintien de ma rémunération pendant cette période, conformément à l'article L.2145-6 du Code du travail.\n\nCette formation est organisée par ${V("orga")}, dans le cadre de l'Institut syndical de formation de la CFTC, organisme agréé.\n\nDans l'attente de votre réponse, je vous prie d'agréer, ${civ}, l'expression de mes salutations distinguées.`;
  if (c.id === "form_public") corps = `Je soussigné(e) ${V("nom")}, ${V("grade")}, sollicite un congé de formation syndicale du ${V("debut")} au ${V("fin")}, afin de suivre la formation « ${V("intitule")} », organisée par ${V("orga")}, dans le cadre de l'Institut syndical de formation de la CFTC.\n\nCette demande est présentée en application du ${V("versant")}.\n\nJe vous prie d'agréer, ${civ}, l'expression de mes salutations distinguées.`;
  return [...tete, "", `À ${V("ville")}, le ${V("date")}`, V("envoi"), "", "Objet : " + objetLettre(c), "", civ + ",", "", corps, "", "", V("nom")].join("\n");
}

/* ---------------------------------------------------------------- Quiz */
let qIdx = -1, qScore = 0;
function rendreQuiz() {
  const z = $("#quiz");
  if (qIdx < 0) {
    z.innerHTML = `<div class="quiz-intro rv"><div class="gros">🧠</div><h3>${t("quiz_t")}</h3><p>${t("quiz_s")}</p><button class="btn btn-p tap brille" id="q-go">${t("commencer")} ${ic("fl", 1)}</button></div>`;
    $("#q-go").addEventListener("click", () => { vibre(); qIdx = 0; qScore = 0; rendreQuiz(); });
  } else if (qIdx < QUIZ.length) {
    const Q = QUIZ[qIdx], L = Q[langue] || Q.fr;
    z.innerHTML = `<div class="q-prog"><span>${t("question_n", { n: qIdx + 1, t: QUIZ.length })}</span><div class="barre"><i style="width:${qIdx / QUIZ.length * 100}%"></i></div></div>
      <div class="q-carte"><h3>${echap(L.q)}</h3><div class="q-opts">${L.o.map((o, k) => `<button class="tap" data-k="${k}"><b>${"ABC"[k]}</b>${echap(o)}</button>`).join("")}</div><div id="q-suite"></div></div>`;
    setTimeout(() => { const b = $(".q-prog .barre i"); if (b) b.style.width = (qIdx + 1) / QUIZ.length * 100 + "%"; }, 50);
    $$(".q-opts button").forEach((b) => b.addEventListener("click", () => {
      const k = +b.dataset.k, ok = k === Q.r;
      $$(".q-opts button").forEach((x) => { x.disabled = true; if (+x.dataset.k === Q.r) x.classList.add("bon"); });
      if (!ok) b.classList.add("faux"); else { qScore++; confettis(14); }
      vibre(ok ? [10, 30, 10] : [40]);
      $("#q-suite").innerHTML = `<div class="q-expl"><b>${ok ? t("bravo") : t("rate")}</b>${echap(L.e)}</div><button class="btn btn-p tap" id="q-next" style="margin-top:14px">${qIdx + 1 < QUIZ.length ? t("suivant") : t("resultat")} ${ic("fl", 1)}</button>`;
      $("#q-next").addEventListener("click", () => { vibre(); qIdx++; rendreQuiz(); $("#seg-droits").scrollIntoView({ behavior: "smooth", block: "start" }); });
    }));
  } else {
    const ratio = qScore / QUIZ.length, msg = ratio >= .9 ? "score_3" : ratio >= .7 ? "score_2" : ratio >= .4 ? "score_1" : "score_0";
    z.innerHTML = `<div class="q-fin"><div class="anneau"><svg viewBox="0 0 92 92"><circle class="fond" cx="46" cy="46" r="40"/><circle class="prog" cx="46" cy="46" r="40"/></svg><div class="nb"><div><b data-compte="${qScore}">${qScore}</b><small>/ ${QUIZ.length}</small></div></div></div>
      <h3>${t(msg)}</h3><div class="deux-btn"><button class="btn btn-s tap" id="q-re" style="width:100%">${t("rejouer")}</button><button class="btn btn-p tap" id="q-share">${t("partager_score")}</button></div></div>`;
    compter(z); setTimeout(() => { $(".q-fin .prog").style.strokeDashoffset = 251.3 * (1 - ratio); }, 200);
    if (ratio >= .7) confettis(80);
    $("#q-re").addEventListener("click", () => { qIdx = 0; qScore = 0; rendreQuiz(); });
    $("#q-share").addEventListener("click", () => partager(t("score_msg", { s: qScore, t: QUIZ.length })));
  }
}

/* ---------------------------------------------------------------- Partage */
async function partager(texte) {
  vibre();
  const data = { title: "CFTC Hauts-de-Seine", text: texte || t("partage_msg"), url: URL_APPLI };
  try { if (navigator.share) { await navigator.share(data); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(data.text + " " + URL_APPLI); toast(t("lien_copie")); } catch (e) { toast(URL_APPLI); }
}
$("#carte-partage").addEventListener("click", () => {
  vibre();
  ouvrirFeuille(`<h3>${t("partage_t")}</h3><p class="sous">${t("partage_s")}</p><img class="qr" src="icones/qr-appli.png" alt="QR code"><p class="qr-url ltr">${URL_APPLI.replace("https://", "")}</p>
    <div class="deux-btn"><button class="btn btn-s tap" id="p-copie" style="width:100%">${ic("copie")}${t("copier_lien")}</button><button class="btn btn-p tap" id="p-share">${ic("partage")}${t("partager_lien")}</button></div>`);
  $("#p-share").addEventListener("click", () => partager());
  $("#p-copie").addEventListener("click", async () => { try { await navigator.clipboard.writeText(URL_APPLI); toast(t("lien_copie")); } catch (e) { toast(URL_APPLI); } });
});

/* ---------------------------------------------------------------- Juridique */
let etape = 0, sujet = "", sujetVoulu = null;
function rendreSujets() {
  $("#sujets").innerHTML = SUJETS.map(([k, i], n) => `<button class="sujet tap" style="--k:${n}" aria-pressed="${sujet === k}" data-s="${k}">${ic(i)}<span>${t(k)}</span></button>`).join("");
  $$(".sujet").forEach((b) => b.addEventListener("click", () => { vibre(); sujet = b.dataset.s; $$(".sujet").forEach((x) => x.setAttribute("aria-pressed", x === b)); setTimeout(() => allerEtape(1), 300); }));
}
function appliquerSujetVoulu() {
  if (!sujetVoulu) return; sujet = sujetVoulu; sujetVoulu = null;
  $("#fin").hidden = true; $("#rdv").hidden = false; rendreSujets(); allerEtape(1);
}
function erreur(id) { const c = $("#" + id).closest(".champ"); c.classList.remove("err"); void c.offsetWidth; c.classList.add("err"); $("#" + id).addEventListener("input", () => c.classList.remove("err"), { once: true }); }
function valide(n) {
  if (n === 0 && !sujet) { toast(t("t_sujet")); return false; }
  if (n === 1 && !$("#f-msg").value.trim()) { erreur("f-msg"); toast(t("t_decrire")); return false; }
  if (n === 2) { let ok = true;
    if (!$("#f-nom").value.trim()) { erreur("f-nom"); ok = false; }
    if ($("#f-tel").value.replace(/\D/g, "").length < 9) { erreur("f-tel"); ok = false; }
    if (!$("#f-rgpd").checked) { $("#case-rgpd").classList.add("err"); ok = false; }
    if (!ok) { toast(t("t_manque")); vibre([20, 60, 20]); } return ok; }
  return true;
}
$("#f-rgpd").addEventListener("change", () => $("#case-rgpd").classList.remove("err"));
function majBoutonSuivant() { $("#btn-suivant").innerHTML = etape === 2 ? `${t("envoyer")} ${ic("envoi", 1)}` : `${t("continuer")} ${ic("fl", 1)}`; $("#etape-num").textContent = t("etape_n", { n: etape + 1 }); }
function allerEtape(n) {
  const recul = n < etape; etape = n;
  $$(".etape").forEach((e) => { e.classList.toggle("on", +e.dataset.e === n); e.classList.toggle("retour", recul); });
  $$(".etapes i").forEach((b, i) => b.classList.toggle("ok", i <= n));
  $("#btn-retour").style.visibility = n ? "visible" : "hidden";
  majBoutonSuivant();
  if ($("#p-juridique h1").getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: "smooth" });
}
$("#btn-retour").addEventListener("click", () => { vibre(); if (etape) allerEtape(etape - 1); });
$("#btn-suivant").addEventListener("click", () => { vibre(); if (!valide(etape)) return; if (etape < 2) return allerEtape(etape + 1); envoyer(); });
function envoyer() {
  const adh = $("#f-adh").checked, s = SUJETS_FR[sujet] || sujet;
  const objet = `Demande de RDV juridique${adh ? " - ADHÉRENT" : ""} - ${s}`;
  const corps = `Bonjour,\n\nJe souhaite prendre rendez-vous avec le service juridique.\n\nNom : ${$("#f-nom").value.trim()}\nTéléphone : ${$("#f-tel").value.trim()}\nE-mail : ${$("#f-mail").value.trim() || "non renseigné"}\nAdhérent CFTC : ${adh ? "oui" : "non"}\nEmployeur : ${$("#f-employeur").value.trim() || "non renseigné"}\nSujet : ${s}\nLangue de l'appli : ${TEXTES[langue].langue}\n\nMa situation :\n${$("#f-msg").value.trim()}\n\n(Demande envoyée depuis l'appli CFTC 92)`;
  $("#rdv").hidden = true; $("#fin").hidden = false; window.scrollTo(0, 0); confettis(70); vibre([10, 50, 10, 50, 30]);
  setTimeout(() => { location.href = `mailto:juridique@cftc92.fr?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`; }, 1000);
}
$("#btn-nouveau").addEventListener("click", () => {
  ["f-nom","f-tel","f-mail","f-employeur","f-msg"].forEach((id) => $("#" + id).value = "");
  $("#f-adh").checked = false; $("#f-rgpd").checked = false; sujet = "";
  rendreSujets(); $("#fin").hidden = true; $("#rdv").hidden = false; allerEtape(0);
});

/* ---------------------------------------------------------------- Syndicats */
let filtreSynd = "tous";
function rendrePucesSynd() {
  $("#puces-synd").innerHTML = SECTEURS.map(([id, i]) => `<button class="${id === filtreSynd ? "on" : ""}" data-id="${id}">${ic(i)}${t("sec_" + id)}</button>`).join("");
  $$("#puces-synd button").forEach((b) => b.addEventListener("click", () => { vibre(); filtreSynd = b.dataset.id; rendrePucesSynd(); rendreSynd(); $(`#puces-synd [data-id="${filtreSynd}"]`).scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); }));
}
const descSynd = (s) => { const k = SYNDICATS.indexOf(s); return langue !== "fr" && SECTEURS_SYND[langue] ? SECTEURS_SYND[langue][k] : s.fr; };
function rendreSynd() {
  const q = $("#q-synd").value, mots = sansAccent(q).split(/\s+/).filter(Boolean);
  $("#chercher-synd").classList.toggle("plein", !!q);
  const res = SYNDICATS.filter((s) => (filtreSynd === "tous" || s.cat.includes(filtreSynd)) && mots.every((m) => sansAccent(s.nom + " " + s.fr + " " + descSynd(s) + " " + s.mots).includes(m)));
  $("#compte").innerHTML = res.length ? (res.length === 1 ? t("n_synd1") : t("n_synd", { n: `<span data-compte="${res.length}">${res.length}</span>` })) : "";
  $("#liste-synd").innerHTML = res.length ? res.map((s) => `
    <div class="synd rv${res.length === 1 ? " open" : ""}">
      <button class="tap" aria-expanded="${res.length === 1}"><div class="ic ${s.g}">${ic(s.i)}</div>
        <div><h3>${echap(s.nom)}${s.local ? '<span class="loc">92</span>' : ""}</h3><p class="resume">${echap(descSynd(s))}</p></div><span class="plus">${ic("plus")}</span></button>
      <div class="corps"><div><p>${echap(descSynd(s))}</p>
        <div class="acts">
          <a class="tap" href="tel:+33${s.tel.slice(1)}">${ic("tel")}${t("appeler")}</a>
          <a class="tap" href="mailto:${echap(s.mail)}">${ic("mail")}E-mail</a>
          ${s.site ? `<a class="tap" href="${echap(s.site)}" target="_blank" rel="noopener">${ic("web")}${t("site")}</a>` : ""}
          ${s.site2 ? `<a class="tap" href="${echap(s.site2.url)}" target="_blank" rel="noopener">${ic("web")}${echap(s.site2.t)}</a>` : ""}
        </div></div></div>
    </div>`).join("") : `<div class="vide rv">${ic("loupe")}<div>${t("aucun_res", { q: echap(q) })}</div></div>`;
  $$("#liste-synd .synd").forEach((c) => $("button", c).addEventListener("click", () => {
    vibre(); const o = !c.classList.contains("open");
    $$("#liste-synd .synd.open").forEach((x) => { if (x !== c) { x.classList.remove("open"); $("button", x).setAttribute("aria-expanded", "false"); } });
    c.classList.toggle("open", o); $("button", c).setAttribute("aria-expanded", o);
  }));
  observer($("#liste-synd")); compter($("#compte"));
}
[["#q-synd", rendreSynd], ["#q-droits", rendreDroits]].forEach(([s, f]) => {
  $(s).addEventListener("input", f);
  $(".effacer", $(s).closest(".chercher")).addEventListener("click", () => { $(s).value = ""; f(); $(s).focus(); });
});
if (estIOS) { const u = "https://maps.apple.com/?q=61%20Jardin%20Boieldieu%2C%2092800%20Puteaux"; $("#btn-itin").href = u; $("#lien-plan").href = u; }

/* ---------------------------------------------------------------- Installation */
const installee = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
let invite = null;
if (!installee && estIOS) $("#carte-installer").classList.add("visible");
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); invite = e; $("#carte-installer").classList.add("visible"); });
$("#carte-installer").addEventListener("click", async () => {
  vibre();
  if (invite) { invite.prompt(); const r = await invite.userChoice; invite = null; if (r.outcome === "accepted") $("#carte-installer").classList.remove("visible"); return; }
  ouvrirFeuille(`<h3>${t("installer_ios_t")}</h3><ol><li><span>${t("ios1")}</span></li><li><span>${t("ios2", { i: ic("partage") })}</span></li><li><span>${t("ios3", { i: ic("ajout") })}</span></li></ol><button class="btn btn-s tap" style="width:100%;margin-top:14px" id="ok-install">${t("compris")}</button>`);
  $("#ok-install").addEventListener("click", fermerFeuille);
});
window.addEventListener("appinstalled", () => { $("#carte-installer").classList.remove("visible"); toast(t("t_installee")); confettis(50); });



/* ---------------------------------------------------------------- Kit du stagiaire */
const KIT_ONGLETS = [["kf1","#20B29E"],["kf2","#2669B2"],["kf3","#E9A800"],["kf4","#EA4F70"],["kf5","#4F58A8"]];
const KIT_JOURNEE = [["9h00","kit_j1",null,"#20B29E"],["9h30","kit_j2",null,"#2669B2"],["10h45","kit_j3","11h00","#2669B2"],["12h00","kit_j4","13h30","#E9A800"],["15h00","kit_j6","15h15","#2669B2"],["17h00","kit_j7",null,"#EA4F70"]];
let kitOnglet = 0;
function kitMaintenant() {
  if (!formations.some((f) => auj >= f.d && auj <= f.df)) return -1;
  const d = new Date(), m = d.getHours() * 60 + d.getMinutes(); if (m > 17 * 60 + 30) return -1;
  let k = -1; KIT_JOURNEE.forEach(([h], i) => { const [hh, mm] = h.split("h").map(Number); if (m >= hh * 60 + mm) k = i; }); return k;
}
function ficheKit(n) {
  const prochaine = formations[0], coches = stock.lire("kit", []);
  if (n === 0) {
    const items = [["c1"],["c2","courrier"],["c3"],["c4","plan"]];
    return `<div class="badge-zone"><div class="cordon"></div><div class="badge-carte"><div class="badge-haut"></div><div class="badge-logo"><img src="logo-ud92-couleur.png" alt=""></div>
        <span class="badge-role">${t("badge")}</span>
        <div class="badge-champ"><label>${t("badge_nom")}</label><input id="badge-nom" placeholder="${echap(t("badge_ph"))}" value="${echap(stock.lire("badge-nom", ""))}"></div>
        <div class="badge-champ"><label>${t("badge_form")}</label><p lang="fr">${prochaine ? echap(prochaine.titre) : ""}</p></div>
        <div class="badge-lieu">Puteaux · La Défense</div></div></div>
      <p class="kp-texte">${t("kit_bienv_s")}</p>
      <div class="check" id="kit-check" style="margin-top:14px"><h4 style="font-family:var(--titre);font-size:16px;margin-top:8px">${t("kit_avant2")}</h4>
        <div class="barre"><i></i></div><span class="compte-c"></span>
        ${items.map(([k, extra]) => `<label><input type="checkbox" data-c="${k}" ${coches.includes(k) ? "checked" : ""}><span class="box"><svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span><span>${t("kit_" + k)}</span>${extra === "courrier" ? `<a class="mini-lien" href="#" data-kit-courrier>${t("kit_c2b")}</a>` : extra === "plan" ? `<a class="mini-lien" href="#" data-kit-onglet="3">${t("kf4")}</a>` : ""}</label>`).join("")}
        <div id="kit-pret"></div></div>`;
  }
  if (n === 1) {
    return `<div class="kp-sessions">${formations.map((f) => { const c = coul(f.niveau); return `<a href="${echap(f.lien)}" target="_blank" rel="noopener" class="tap"><span class="m" style="background:${c[1]}">${f.d.getDate()}–${f.df.getDate()}<br>${echap(moisCourt(f.d))}</span><div><b lang="fr">${echap(f.titre)}</b><small>${echap(nivTxt(f.niveau))} · ${t("n_jours", { n: nbJ(f) })} · ${echap(dansTxt(f.d))}</small></div></a>`; }).join("") || `<p class="kp-texte">${t("aucune_form")}</p>`}</div>
      <a class="btn btn-p tap" href="#formations" id="kit-vers-form" style="margin-top:16px">${t("kit_cal_lien")} ${ic("fl", 1)}</a>`;
  }
  if (n === 2) {
    const now = kitMaintenant();
    return `<div class="billet"><div class="billet-haut">
        <div class="billet-heures"><div><small>${t("kit_accueil")}</small><b>9h00</b></div><div class="billet-trajet"><span>✈</span></div><div style="text-align:end"><small>${t("kit_fin")}</small><b>17h00</b></div></div>
        <ul class="billet-liste">${KIT_JOURNEE.map(([h, k, jusqua, c], i) => `<li class="${i === now ? "now" : ""}"><time style="--hc:${c}" class="ltr">${h}</time><div><strong>${t(k)}</strong>${k === "kit_j1" ? "" : jusqua ? `<span class="ltr">→ ${jusqua}</span>` : ""}</div>${i === now ? `<em>${t("kit_maintenant")}</em>` : ""}</li>`).join("")}</ul>
      </div>
      <div class="billet-coupe"><i></i><i></i></div>
      <div class="billet-talon"><div class="large"><small>${t("kit_dest")}</small><b>Union Départementale CFTC 92</b></div>
        <div><small>${t("kit_adresse")}</small><b class="ltr">61 Jardin Boieldieu<br>92800 Puteaux</b></div><div><small>${t("kit_quartier")}</small><b>La Défense</b></div>
        <div class="code-barre"></div></div></div>`;
  }
  if (n === 3) {
    const itin = $("#btn-itin").href;
    return `<a class="plan-cadre" href="${itin}" target="_blank" rel="noopener"><img src="plan-acces.jpg" alt="Plan du quartier de La Défense" loading="lazy"></a>
      <div class="plan-legende"><span>📍 Résidence Boieldieu</span><span>${t("kit_plan_clic")} →</span></div>
      <div class="kp-bloc"><h4>🚆 ${t("kit_transports")}</h4><div class="lignes" style="margin:0"><span><i style="background:#E3051B">A</i>RER A</span><span><i style="background:#FFCD00;color:#14213D">1</i>Métro 1</span><span><i style="background:#C04191">T2</i>Tram</span><span><i style="background:#7B8AB0">L·U</i>Transilien</span></div></div>
      <div class="kp-bloc"><h4>🚗 ${t("kit_voiture")}</h4><div class="kp-p"><i>P</i>Parking CNIT</div><div class="kp-p"><i>P</i>Parking Les Quatre Temps</div><div class="kp-p"><i>P</i>Parking Villon</div></div>
      <div class="post-it"><p>${t("kit_parvis")}</p><p>${t("kit_parking")}</p></div>`;
  }
  return `<p class="kp-texte" style="margin-top:0">${t("kit_contact_s")}</p>
    <div class="liste">
      <a class="ligne tap" href="tel:+33981420277"><div class="ic g-bleu">${ic("tel")}</div><div><b>${t("secretariat")}</b><small class="ltr">09 81 42 02 77</small></div></a>
      <a class="ligne tap" href="mailto:contact@cftc92.fr"><div class="ic g-vert">${ic("mail")}</div><div><b>${t("ecrire")}</b><small class="ltr">contact@cftc92.fr</small></div></a>
      <a class="ligne tap" href="tel:+33619102235"><div class="ic g-jaune">${ic("tel")}</div><div><b>Karine Cotaya</b><small>${t("coord_form")} · <span class="ltr">06 19 10 22 35</span></small></div></a>
      <a class="ligne tap" href="mailto:cftckarinecotaya@outlook.fr"><div class="ic g-rose">${ic("mail")}</div><div><b>Karine Cotaya</b><small class="ltr">cftckarinecotaya@outlook.fr</small></div></a>
    </div>`;
}
function afficherFicheKit(n) {
  kitOnglet = n;
  const [k, c] = KIT_ONGLETS[n], z = $("#kp-zone");
  $$("#kp-onglets button").forEach((b, i) => b.classList.toggle("on", i === n));
  const b = $(`#kp-onglets button[data-n="${n}"]`); if (b) b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  z.innerHTML = `<div class="kp-fiche" style="--tc:${c}"><small>${t("kit_fiche", { n: n + 1 })}</small><h3>${n === 0 ? t("kit_bienv_t") : n === 1 ? t("kit_cal_t") : n === 2 ? t("kit_billet") : n === 3 ? t("kit_plan_t") : t("kit_contact_t")}</h3>${ficheKit(n)}</div>`;
  if (n === 0) brancherCheck();
  $$("#kp-zone [data-kit-onglet]").forEach((x) => x.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); vibre(); afficherFicheKit(+x.dataset.kitOnglet); }));
  const v = $("#kit-vers-form"); if (v) v.addEventListener("click", () => fermerPanneau(true));
}
function brancherCheck() {
  let coches = stock.lire("kit", []); const total = 4;
  const maj = (fete) => {
    const n = coches.length;
    $("#kit-check .barre i").style.width = n / total * 100 + "%";
    $("#kit-check .compte-c").textContent = t("kit_progres", { n, t: total });
    $("#kit-pret").innerHTML = n === total ? `<div class="pret">${t("kit_pret")}</div>` : "";
    if (fete && n === total) { confettis(70); vibre([10, 50, 10, 50, 30]); }
  };
  setTimeout(() => maj(false), 250);
  $$("#kit-check input").forEach((c) => c.addEventListener("change", () => {
    vibre(); coches = coches.filter((x) => x !== c.dataset.c); if (c.checked) coches.push(c.dataset.c);
    stock.ecrire("kit", coches); maj(c.checked);
  }));
  $("#badge-nom").addEventListener("input", (e) => stock.ecrire("badge-nom", e.target.value));
  $("[data-kit-courrier]").addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation();
    const f = formations[0]; ouvrirCourrier("form_prive", f ? { debut: iso(f.d), fin: iso(f.df), nbjours: String(nbJ(f)), orga: LIEU_FORMATION } : {}); });
}
function ouvrirKit() {
  vibre();
  ouvrirPanneau(t("kit_titre"), `<div class="lect-corps" style="padding-top:4px">
    <div class="kp">
      <div class="kp-tete"><div class="kp-logo"><img src="logo-ud92-couleur.png" alt="CFTC Union Départementale des Hauts-de-Seine"></div>
        <div class="kp-titre"><small>Union Départementale CFTC des Hauts-de-Seine</small><b>${t("kit_titre")}</b><span>${t("kit_hors_ligne")}</span></div></div>
      <div class="kp-onglets" id="kp-onglets">${KIT_ONGLETS.map(([k, c], i) => `<button data-n="${i}" style="--tc:${c}"><i>${i + 1}</i>${t(k)}</button>`).join("")}</div>
      <div id="kp-zone"></div>
      <div class="kp-pied">● ● ● ● ● ● ● ✈</div>
    </div></div>`);
  $$("#kp-onglets button").forEach((b) => b.addEventListener("click", () => { vibre(); afficherFicheKit(+b.dataset.n); }));
  afficherFicheKit(0);
}
$$("[data-kit]").forEach((b) => b.addEventListener("click", ouvrirKit));

/* ---------------------------------------------------------------- Escape game */
function ouvrirJeu() {
  vibre(12);
  const j = $("#jeu");
  if (!$("iframe", j)) { const f = document.createElement("iframe"); f.src = "escape-game.html"; f.title = "La Maison syndicale"; f.allow = "fullscreen; autoplay"; f.setAttribute("allowfullscreen", ""); j.insertBefore(f, $("#jeu-quitter")); }
  j.classList.add("on"); document.body.style.overflow = "hidden";
  if (langue !== "fr") toast(t("jeu_fr"));
  try { history.pushState({ jeu: 1 }, "", location.hash || "#accueil"); } catch (e) {}
}
function fermerJeu(sansRetour) {
  $("#jeu").classList.remove("on"); document.body.style.overflow = "";
  if (!sansRetour && history.state && history.state.jeu) history.back();
}
$$("[data-jeu]").forEach((b) => b.addEventListener("click", ouvrirJeu));
$("#jeu-quitter").addEventListener("click", () => { vibre(); fermerJeu(); });
window.addEventListener("popstate", () => { if ($("#jeu").classList.contains("on")) fermerJeu(true); });

/* ---------------------------------------------------------------- Démarrage */
function toutRendre() {
  rendreThemes(); rendreFiltres(); rendreFormationsTout(); rendrePucesDroits(); rendreDroits(); rendreCourriers(); rendreQuiz();
  rendreSujets(); majBoutonSuivant(); rendrePucesSynd(); rendreSynd();
  if (actusChargees) { actusChargees = false; if ($("#v-actus").classList.contains("on")) chargerActus(); }
}
appliquerTextes();
toutRendre();
afficher(location.hash.slice(1) || "accueil");
window.addEventListener("hashchange", () => { if (location.hash === "#juridique") appliquerSujetVoulu(); });
chargerFormations();
setTimeout(() => { placerPilule(); placerCurseurs(); }, 300);
if (document.fonts) document.fonts.ready.then(() => { placerPilule(); placerCurseurs(); });
if ("serviceWorker" in navigator) window.addEventListener("load", () => { try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {} });
window.addEventListener("offline", () => toast(t("t_horsco")));
window.addEventListener("online", () => toast(t("t_enligne")));
}
