const I18N = {
  fr: {
    metaTitle: "Onyxium — Wiki",
    metaDesc: "Wiki du mod Onyxium pour Minecraft 1.20.1 — stats, passifs et effets.",
    badge: "Minecraft 1.20.1 · Forge 47+ · Onyxium v2.0.1",
    subtitle: "Matériau endgame du Nether. Minerai → onyx brut → lingot, armure à passifs, Autosmelt et enchantements des ténèbres.",
    footer: "Onyxium v2.0.1 — Wiki non officiel",
    ui: { copy: "Copier", copied: "Copié !", backTop: "Retour en haut" },
    nav: {
      intro: "Introduction", resources: "Ressources", smelting: "Fusion", crafts: "Crafts", tools: "Outils",
      armor: "Armure", synergy: "Synergie 4/4", autosmelt: "Autosmelt", darknessTouch: "Toucher des ténèbres",
      claw: "Griffe d'ombre", darkness: "Dégâts de ténèbres", worldgen: "Génération", config: "Configuration", cost: "Coût total"
    },
    hero: { ingot: "Lingot d'onyx", sword: "Épée en onyx", helmet: "Casque en onyx", crystal: "Cristal d'ombre" },
    intro: {
      title: "Introduction",
      text: "Progression située dans le <strong>Nether</strong> : minerai → <strong>onyx brut</strong> → lingot (four) → outils, armure 3D et améliorations à l'enclume.",
      dimension: "Dimension", nether: "Nether"
    },
    resources: {
      title: "Ressources", ore: "Minerai d'onyx", oreDesc: "Drop : onyx brut · Fortune OK",
      raw: "Onyx brut", rawDesc: "Fonte → lingot d'onyx",
      ingot: "Lingot d'onyx", ingotDesc: "Craft & réparation", block: "Bloc d'onyx",
      blockDesc: "Stockage (9 lingots)", rune: "Rune d'onyx", runeDesc: "4 % sur Wither · débloque Toucher des ténèbres",
      crystal: "Cristal d'ombre", crystalDesc: "28 émeraudes + 2 diamants"
    },
    smelting: {
      title: "Fusion",
      intro: "L'onyx brut s'obtient en minant le minerai du Nether, puis se fond en <strong>lingot d'onyx</strong> au four ou au haut fourneau.",
      input: "Entrée", output: "Sortie", station: "Station", time: "Temps", xp: "XP",
      furnace: "Four", blast: "Haut fourneau",
      note: "Silk Touch sur le minerai donne le bloc de minerai. Fortune s'applique sur l'onyx brut. L'Autosmelt des outils onyx fond aussi l'onyx brut au minage."
    },
    crafts: {
      title: "Recettes de craft", intro: "Tous les crafts utilisent le tag <code>forge:ingots/onyx</code>.",
      sword: "Épée (2 lingots)", pickaxe: "Pioche (3 lingots)", helmet: "Casque (5 lingots)",
      armorCost: "Coût en lingots par pièce d'armure", piece: "Pièce", ingots: "Lingots", pattern: "Pattern",
      helmetP: "Casque", chest: "Plastron", legs: "Jambières", boots: "Bottes"
    },
    tools: {
      title: "Outils Onyx", mineLevel: "Niveau minage", mineSpeed: "Vitesse minage",
      durability: "Durabilité", enchant: "Enchantabilité", tool: "Outil", ingots: "Lingots",
      damage: "Dégâts", atkSpeed: "Vitesse attaque", special: "Spécial", sword: "Épée", pickaxe: "Pioche",
      axe: "Hache", shovel: "Pelle", hoe: "Houe", swordSpec: "+2 dégâts si set 4/4",
      autosmeltToggle: "Autosmelt (toggle)", hoeSpec: "+10 vitesse minage si set 4/4",
      repair: "Réparation : lingot d'onyx en table de craft ou enclume."
    },
    armor: {
      title: "Armure Onyx", helmet: "Casque", chest: "Plastron", legs: "Jambières", boots: "Bottes",
      helmetS: "4 armure · 448 dur.", chestS: "9 armure · 652 dur.", legsS: "7 armure · 611 dur.",
      bootsS: "4 armure · 448 dur.", total: "Armure totale", toughness: "Robustesse",
      knockback: "Recul set", enchant: "Enchantabilité", resonance: "Résonance d'onyx",
      resonanceIntro: "Passif progressif selon le nombre de pièces équipées.",
      ttName: "Plastron en onyx", ttResonance: "Résonance d'onyx", tt2: "[2/2] +2", tt2s: " dégâts",
      tt4: "[4/4] 20%", tt4s: " ténèbres", tier: "Palier", condition: "Condition", effect: "Effet",
      permanent: "Permanent", pieces14: "1–4 pièces", perPiece: "+0,25 armure par pièce",
      pieces2: "2+ pièces", atk2: "+2 dégâts d'attaque", fullSet: "Set complet (4/4)",
      dark20: "20% dégâts → ténèbres (ignore 50% armure)"
    },
    synergy: {
      title: "Synergie 4/4",
      intro: "Avec le <strong>set complet</strong>, chaque outil Onyx reçoit un bonus supplémentaire.",
      tool: "Outil", bonus: "Bonus", detail: "Détail",
      swordD: "Cumulable avec [2/2] armure → <strong>+4 total</strong> avec set + épée Onyx",
      hoeD: "+10 vitesse de minage", pickD: "Toggle clic droit", swordB: "+2 dégâts d'attaque",
      autosmelt: "Autosmelt",
      max: "<strong>Maximum épée</strong> — Set 4/4 + épée Onyx : <strong>+4 dégâts d'attaque</strong> (+2 armure +2 synergie)."
    },
    autosmelt: {
      title: "Autosmelt", intro: "Pioche, hache et pelle Onyx.",
      inactive: "Inactif", active: "Actif", effect: "Actif : les blocs minés sont cuits (ex. onyx brut → lingot).",
      hint: "Cliquez pour basculer l'état"
    },
    darknessTouch: {
      title: "Toucher des ténèbres",
      intro: "Enchantement trésor pour <strong>épées et haches</strong> uniquement. Débloqué une fois par joueur via la <strong>rune d'onyx</strong>, puis proposé à la table d'enchantement.",
      ttName: "Rune d'onyx", ttUse: "Clic droit sur une table d'enchantement",
      ttLabel: "Toucher des ténèbres", ttRange: " à ", ttSuffix: " dégâts de ténèbres / coup",
      ttDetail: "Compatible épées et haches onyx ou vanilla",
      unlock: "Déblocage", levels: "Niveaux à la table",
      tableLevel: "Niveau table", enchant: "Enchantement", bonus: "Bonus / coup",
      l1: "Toucher des ténèbres I", l2: "Toucher des ténèbres II", l3: "Toucher des ténèbres III",
      bonus1: "+0,5", bonus2: "+1,0", bonus3: "+1,5",
      step1: "Tuer le <strong>Wither</strong> : <strong>4 %</strong> de chance de drop une <strong>rune d'onyx</strong>.",
      step2: "Clic droit avec la rune sur une <strong>table d'enchantement</strong> (consommée, déblocage permanent).",
      step3: "Enchante une épée ou hache : l'enchantement apparaît à partir du <strong>niveau 10</strong> (~35 % de chance par tirage).",
      note: "Les niveaux I, II et III dépendent du coût du slot (10–19, 20–29, 30). Les dégâts bonus utilisent le type <code>umbral_darkness</code>."
    },
    claw: {
      title: "Griffe d'ombre",
      intro: "Enclume : <strong>épée</strong> + <strong>1 cristal d'ombre</strong> · <strong>8 niveaux d'XP</strong> · une seule application par épée.",
      ttName: "Cristal d'ombre", ttUse: "À l'enclume sur n'importe quelle épée.",
      ttLabel: "Griffe d'ombre", ttRange: " à ", ttSuffix: " dégâts de ténèbres",
      ttDetail: "Plus vos PV sont bas, plus les dégâts sont élevés.",
      damageCalc: "Statistique de calcul de dégâts", cooldown: "Cooldown", durability: "Durabilité",
      bypass: "Bypass armure", cap: "Plafond",
      formula: "bonus = min(1,0 + PV_manquants × 0,35 ; 8,0) × jauge_d'attaque",
      hp: "PV attaquant (max 20)", missing: "PV manquants",
      bonus: "Bonus (jauge pleine)", capNote: "8,0 (plafond)",
      death: "Messages de mort : <em>« …est mort à cause d'une Griffe d'ombre »</em>",
      simLabel: "Simulateur — PV de l'attaquant", simHint: "Jauge d'attaque pleine · déplacez le curseur"
    },
    darkness: {
      title: "Dégâts de ténèbres",
      intro: "Type de dégâts <code>umbral_darkness</code> — Griffe d'ombre, enchantement Toucher des ténèbres et passif armure 4/4.",
      source: "Source", mechanic: "Mécanique", bypass: "Bypass armure",
      clawS: "Griffe d'ombre", clawM: "Dégâts <strong>bonus séparés</strong> du coup principal",
      touchS: "Toucher des ténèbres", touchM: "<strong>+0,5 / niveau</strong> par coup (max III)",
      armorS: "Armure 4/4", armorM: "<strong>Conversion</strong> d'une partie des dégâts physiques",
      calc: "<strong>Bypass</strong> — 50 % de la réduction d'armure ignorée sur les dégâts de ténèbres.",
      death: "Messages de mort (passif armure) : <em>« …a été consumé par les ténèbres »</em>"
    },
    worldgen: {
      title: "Génération (Nether)", intro: "Hauteur <strong>Y 12–96</strong> · netherrack & blackstone",
      biome: "Biome", attempts: "Tentatives/chunk", rarity: "Filtre rareté", vein: "Taille veine",
      richness: "Richesse", wastes: "Nether Wastes", forest: "Forêts (Crimson/Soul)",
      deltas: "Basalt Deltas", deltasM: "Deltas (modifié)", deltasR: "Deltas (rare)",
      mod: "Modérée", rare: "Rare", high: "Élevée", bonus: "Bonus veine", veryRare: "Très rare, grosses veines",
      cmd: "Commande de localisation",
      cmdText: "<code>/onyxium locate_onyx</code> ou <code>/locateonyx</code> — Nether uniquement.",
      note: "<strong>Chunks nouvellement générés</strong> requis après modification de la config."
    },
    config: {
      title: "Configuration serveur", intro: "Fichier <code>config/onyxium-common.toml</code> — <code>1.0</code> = défaut.",
      option: "Option", default: "Défaut", range: "Plage", effect: "Effet",
      wgEnable: "Active/désactive toute la génération de minerai",
      wgRatio: "× tentatives de veines · ÷ filtres de rareté",
      ssCd: "false = proc à chaque coup", ssDmg: "Multiplie bonus (+1 / +0,35/PV / plafond 8)",
      ssDur: "Multiplie perte durabilité par proc",
      arDark: "Multiplie conversion ténèbres (base 20%)", arPen: "Multiplie bypass armure (base 50%)"
    },
    cost: {
      title: "Coût total équipement", category: "Catégorie", detail: "Détail", ingots: "Lingots",
      armorD: "Casque 5 + plastron 8 + jambières 7 + bottes 4",
      toolsD: "Épée 2 + pioche 3 + hache 3 + pelle 1 + houe 2",
      armor: "Armure", tools: "Outils", total: "Total", sticks: "+ 5 bâtons pour outils",
      practice: "<strong>En pratique</strong> — 35 lingots pour l'équipement complet (minerai → onyx brut → fonte). Cristal d'ombre via marchand ambulant ; rune d'onyx via Wither."
    }
  },
  en: {
    metaTitle: "Onyxium — Wiki",
    metaDesc: "Onyxium mod wiki for Minecraft 1.20.1 — stats, passives and effects.",
    badge: "Minecraft 1.20.1 · Forge 47+ · Onyxium v2.0.1",
    subtitle: "Nether endgame material. Ore → raw onyx → ingot, armor passives, Autosmelt and darkness enchantments.",
    footer: "Onyxium v2.0.1 — Unofficial wiki",
    ui: { copy: "Copy", copied: "Copied!", backTop: "Back to top" },
    nav: {
      intro: "Introduction", resources: "Resources", smelting: "Smelting", crafts: "Crafts", tools: "Tools",
      armor: "Armor", synergy: "4/4 Synergy", autosmelt: "Autosmelt", darknessTouch: "Darkness Touch",
      claw: "Shadow Claw", darkness: "Darkness damage", worldgen: "World gen", config: "Configuration", cost: "Total cost"
    },
    hero: { ingot: "Onyx ingot", sword: "Onyx sword", helmet: "Onyx helmet", crystal: "Shadow crystal" },
    intro: {
      title: "Introduction",
      text: "Progression in the <strong>Nether</strong>: ore → <strong>raw onyx</strong> → ingot (furnace) → tools, 3D armor and anvil upgrades.",
      dimension: "Dimension", nether: "Nether"
    },
    resources: {
      title: "Resources", ore: "Onyx ore", oreDesc: "Drops raw onyx · Fortune OK",
      raw: "Raw onyx", rawDesc: "Smelt → onyx ingot",
      ingot: "Onyx ingot", ingotDesc: "Craft & repair", block: "Onyx block",
      blockDesc: "Storage (9 ingots)", rune: "Onyx rune", runeDesc: "4% from Wither · unlocks Darkness Touch",
      crystal: "Shadow crystal", crystalDesc: "28 emeralds + 2 diamonds"
    },
    smelting: {
      title: "Smelting",
      intro: "Raw onyx drops from Nether ore and is smelted into an <strong>onyx ingot</strong> in a furnace or blast furnace.",
      input: "Input", output: "Output", station: "Station", time: "Time", xp: "XP",
      furnace: "Furnace", blast: "Blast furnace",
      note: "Silk Touch on ore returns the ore block. Fortune applies to raw onyx. Onyx Autosmelt also smelts raw onyx when mining."
    },
    crafts: {
      title: "Crafting recipes", intro: "All crafts use the <code>forge:ingots/onyx</code> tag.",
      sword: "Sword (2 ingots)", pickaxe: "Pickaxe (3 ingots)", helmet: "Helmet (5 ingots)",
      armorCost: "Ingots per armor piece", piece: "Piece", ingots: "Ingots", pattern: "Pattern",
      helmetP: "Helmet", chest: "Chestplate", legs: "Leggings", boots: "Boots"
    },
    tools: {
      title: "Onyx Tools", mineLevel: "Mining level", mineSpeed: "Mining speed",
      durability: "Durability", enchant: "Enchantability", tool: "Tool", ingots: "Ingots",
      damage: "Damage", atkSpeed: "Attack speed", special: "Special", sword: "Sword", pickaxe: "Pickaxe",
      axe: "Axe", shovel: "Shovel", hoe: "Hoe", swordSpec: "+2 damage with 4/4 set",
      autosmeltToggle: "Autosmelt (toggle)", hoeSpec: "+10 mining speed with 4/4 set",
      repair: "Repair with onyx ingot at crafting table or anvil."
    },
    armor: {
      title: "Onyx Armor", helmet: "Helmet", chest: "Chestplate", legs: "Leggings", boots: "Boots",
      helmetS: "4 armor · 448 dur.", chestS: "9 armor · 652 dur.", legsS: "7 armor · 611 dur.",
      bootsS: "4 armor · 448 dur.", total: "Total armor", toughness: "Toughness",
      knockback: "Set knockback", enchant: "Enchantability", resonance: "Onyx resonance",
      resonanceIntro: "Progressive passive based on equipped pieces.",
      ttName: "Onyx chestplate", ttResonance: "Onyx resonance", tt2: "[2/2] +2", tt2s: " damage",
      tt4: "[4/4] 20%", tt4s: " darkness", tier: "Tier", condition: "Condition", effect: "Effect",
      permanent: "Permanent", pieces14: "1–4 pieces", perPiece: "+0.25 armor per piece",
      pieces2: "2+ pieces", atk2: "+2 attack damage", fullSet: "Full set (4/4)",
      dark20: "20% damage → darkness (ignores 50% armor)"
    },
    synergy: {
      title: "4/4 Synergy",
      intro: "With the <strong>full set</strong>, each Onyx tool gets an extra bonus.",
      tool: "Tool", bonus: "Bonus", detail: "Detail",
      swordD: "Stacks with armor [2/2] → <strong>+4 total</strong> with set + Onyx sword",
      hoeD: "+10 mining speed", pickD: "Right-click toggle", swordB: "+2 attack damage",
      autosmelt: "Autosmelt",
      max: "<strong>Max sword</strong> — 4/4 set + Onyx sword: <strong>+4 attack damage</strong> (+2 armor +2 synergy)."
    },
    autosmelt: {
      title: "Autosmelt", intro: "Onyx pickaxe, axe and shovel.",
      inactive: "Inactive", active: "Active", effect: "Active: mined blocks are smelted (e.g. raw onyx → ingot).",
      hint: "Click to toggle state"
    },
    darknessTouch: {
      title: "Darkness Touch",
      intro: "Treasure enchantment for <strong>swords and axes</strong> only. Unlocked once per player with an <strong>onyx rune</strong>, then offered at the enchantment table.",
      ttName: "Onyx rune", ttUse: "Right-click an enchantment table",
      ttLabel: "Darkness Touch", ttRange: " to ", ttSuffix: " darkness damage / hit",
      ttDetail: "Works on onyx or vanilla swords and axes",
      unlock: "Unlock", levels: "Table levels",
      tableLevel: "Table level", enchant: "Enchantment", bonus: "Bonus / hit",
      l1: "Darkness Touch I", l2: "Darkness Touch II", l3: "Darkness Touch III",
      bonus1: "+0.5", bonus2: "+1.0", bonus3: "+1.5",
      step1: "Kill the <strong>Wither</strong>: <strong>4%</strong> chance to drop an <strong>onyx rune</strong>.",
      step2: "Right-click the rune on an <strong>enchantment table</strong> (consumed, permanent unlock).",
      step3: "Enchant a sword or axe: the enchant appears from <strong>level 10</strong> (~35% chance per roll).",
      note: "Levels I, II and III depend on slot cost (10–19, 20–29, 30). Bonus damage uses the <code>umbral_darkness</code> type."
    },
    claw: {
      title: "Shadow Claw",
      intro: "Anvil: <strong>sword</strong> + <strong>1 shadow crystal</strong> · <strong>8 XP levels</strong> · one upgrade per sword.",
      ttName: "Shadow Crystal", ttUse: "At anvil on any sword.",
      ttLabel: "Shadow Claw", ttRange: " to ", ttSuffix: " darkness damage",
      ttDetail: "The lower your health, the more damage it deals.",
      damageCalc: "Damage calculation stats", cooldown: "Cooldown", durability: "Durability",
      bypass: "Armor bypass", cap: "Cap",
      formula: "bonus = min(1.0 + missing_HP × 0.35, 8.0) × attack_gauge",
      hp: "Attacker HP (max 20)", missing: "Missing HP",
      bonus: "Bonus (full gauge)", capNote: "8.0 (cap)",
      death: "Death message: <em>\"…died from Shadow Claw\"</em>",
      simLabel: "Simulator — attacker HP", simHint: "Full attack gauge · drag the slider"
    },
    darkness: {
      title: "Darkness damage",
      intro: "Custom damage type <code>umbral_darkness</code> — Shadow Claw, Darkness Touch enchantment and 4/4 armor passive.",
      source: "Source", mechanic: "Mechanic", bypass: "Armor bypass",
      clawS: "Shadow Claw", clawM: "<strong>Separate bonus damage</strong> from main hit",
      touchS: "Darkness Touch", touchM: "<strong>+0.5 / level</strong> per hit (max III)",
      armorS: "Armor 4/4", armorM: "<strong>Converts</strong> part of physical damage",
      calc: "<strong>Bypass</strong> — 50% of armor reduction ignored on darkness damage.",
      death: "Death message (armor passive): <em>\"…was consumed by darkness\"</em>"
    },
    worldgen: {
      title: "World generation (Nether)", intro: "Height <strong>Y 12–96</strong> · netherrack & blackstone",
      biome: "Biome", attempts: "Attempts/chunk", rarity: "Rarity filter", vein: "Vein size",
      richness: "Richness", wastes: "Nether Wastes", forest: "Forests (Crimson/Soul)",
      deltas: "Basalt Deltas", deltasM: "Deltas (modified)", deltasR: "Deltas (rare)",
      mod: "Moderate", rare: "Rare", high: "High", bonus: "Bonus vein", veryRare: "Very rare, large veins",
      cmd: "Locate command",
      cmdText: "<code>/onyxium locate_onyx</code> or <code>/locateonyx</code> — Nether only.",
      note: "<strong>Newly generated</strong> chunks required after config changes."
    },
    config: {
      title: "Server configuration", intro: "File <code>config/onyxium-common.toml</code> — <code>1.0</code> = default.",
      option: "Option", default: "Default", range: "Range", effect: "Effect",
      wgEnable: "Enables/disables all ore generation",
      wgRatio: "× vein attempts · ÷ rarity filters",
      ssCd: "false = proc every hit", ssDmg: "Multiplies bonus (+1 / +0.35/HP / cap 8)",
      ssDur: "Multiplies durability cost per proc",
      arDark: "Multiplies darkness conversion (base 20%)", arPen: "Multiplies armor bypass (base 50%)"
    },
    cost: {
      title: "Total equipment cost", category: "Category", detail: "Detail", ingots: "Ingots",
      armorD: "Helmet 5 + chestplate 8 + leggings 7 + boots 4",
      toolsD: "Sword 2 + pickaxe 3 + axe 3 + shovel 1 + hoe 2",
      armor: "Armor", tools: "Tools", total: "Total", sticks: "+ 5 sticks for tools",
      practice: "<strong>In practice</strong> — 35 ingots for full gear (ore → raw onyx → smelt). Shadow crystal from wandering trader; onyx rune from Wither."
    }
  }
};

function getNested(obj, path) {
  return path.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : null), obj);
}

let currentLang = "fr";

function setLang(lang) {
  currentLang = I18N[lang] ? lang : "fr";
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict.metaTitle;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = dict.metaDesc;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = getNested(dict, el.dataset.i18n);
    if (val !== null) el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const val = getNested(dict, el.dataset.i18nHtml);
    if (val !== null) el.innerHTML = val;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  const backTop = document.getElementById("back-top");
  if (backTop) backTop.setAttribute("aria-label", dict.ui.backTop);

  localStorage.setItem("onyxium-wiki-lang", currentLang);
  refreshLocalizedNumbers();
}

function refreshLocalizedNumbers() {
  const locale = currentLang === "en" ? "en-US" : "fr-FR";
  const clawBonuses = { 20: 1, 15: 2.75, 10: 4.5, 5: 6.25 };

  document.querySelectorAll("#claw-table-body tr").forEach((row) => {
    const hp = parseInt(row.dataset.hp, 10);
    if (Number.isNaN(hp) || hp === 0 || !row.cells[2]) {
      return;
    }
    row.cells[2].textContent = clawBonuses[hp].toLocaleString(locale, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    });
  });

  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: currentLang } }));
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("onyxium-wiki-lang");
  setLang(saved === "en" ? "en" : "fr");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
});

window.OnyxiumI18n = { setLang, getLang: () => currentLang, t: (key) => getNested(I18N[currentLang], key) };
