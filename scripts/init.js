import { willkommenEinrichten, willkommenZeigen } from "./willkommen.js";

const MODULE_ID = "foundryvtt-dnd5e55-lang-de";
const SETTING_ENABLE_COMPENDIUM_TRANSLATIONS = "enableCompendiumTranslations";
const MODULE_PACK_NAME = "dnd5e55-de-tooltips";
const MODULE_PACK_COLLECTION = `${MODULE_ID}.${MODULE_PACK_NAME}`;

// Das deutsche Regelglossar liegt im Spielerhandbuch-Modul, ein Journal mit denselben
// Seiten-IDs wie der englische Systemanhang. Darauf zeigen bereits alle 2211 @UUID-Verweise.
// Damit `&Reference[prone]` denselben Weg nimmt, werden die condition/rule-Referenzen des
// Systems auf dieses Glossar umgebogen -- aber nur, wenn es installiert und geladen ist.
const GLOSSARY_PACK = "dnd-players-handbook-deutsch.playerhandbuch-deutsch";
const GLOSSARY_JOURNAL_ID = "mFRNYJCXrMxqgnkv";

// Verweise auf das englische Spielerhandbuch führen ohne dieses Modul ins Leere. Dann zeigen sie
// auf den gleichen Eintrag im SRD des Systems. Ab dnd5e 5.2 leitet das System selbst um, für 5.0
// und 5.1 bleibt es unsere Aufgabe.
const PHB_MODULE_ID = "dnd-players-handbook";
// Nur echte Inhaltsverweise. data-uuid tragen auch Listenzeilen, Knöpfe und Kontrollkästchen
// anderer Module, und die speichern diesen Wert (Issue #8: Zauber doppelt in Spell Book).
const LEGACY_LINK_SELECTOR = "a.content-link[data-uuid], a.entity-link[data-uuid]";
const LEGACY_UUID_PREFIX_MAP = new Map([
  ["Compendium.dnd-players-handbook.content.", "Compendium.dnd5e.content24."],
  ["Compendium.dnd-players-handbook.equipment.", "Compendium.dnd5e.equipment24."],
  ["Compendium.dnd-players-handbook.spells.", "Compendium.dnd5e.spells24."],
  ["Compendium.dnd-players-handbook.classes.", "Compendium.dnd5e.classes24."],
  ["Compendium.dnd-players-handbook.origins.", "Compendium.dnd5e.origins24."],
  ["Compendium.dnd-players-handbook.feats.", "Compendium.dnd5e.feats24."],
  ["Compendium.dnd-players-handbook.tables.", "Compendium.dnd5e.tables24."]
]);
const REFERENCE_LABEL_MAP_DE = new Map([
  ["Attack", "Angriff"],
  ["Dash", "Sprinten"],
  ["Disengage", "R\u00fcckzug"],
  ["Dodge", "Ausweichen"],
  ["Help", "Helfen"],
  ["Hide", "Verstecken"],
  ["Influence", "Beeinflussen"],
  ["Magic", "Magie"],
  ["Ready", "Bereithalten"],
  ["Search", "Suchen"],
  ["Study", "Studieren"],
  ["Utilize", "Nutzen"],
  ["D20 Test", "W20-Wurf"],
  ["D20 Tests", "W20-W\u00fcrfe"],
  ["Critical Hit", "Kritischer Treffer"],
  ["Bonus Actions", "Bonusaktionen"],
  ["Reactions", "Reaktionen"]
]);
const TOC_HEADING_MAP_DE = new Map([
  ["Playing the Game", "Das Spielgeschehen"],
  ["Character Classes", "Klassen"],
  ["Character Origins", "Charakterherk\u00fcnfte"],
  ["Equipment", "Ausr\u00fcstung"],
  ["Spells", "Zauber"],
  ["Feats", "Talente"],
  ["Rules Glossary", "Regelglossar"],
  ["Gameplay Toolbox", "Spielhilfen"],
  ["The Basics", "Grundlagen"],
  ["Ensuring Fun for All", "Spa\u00df f\u00fcr alle sichern"],
  ["Magic Items", "Magische Gegenst\u00e4nde"],
  ["How to Use a Monster", "Monster verwenden"],
  ["Monster A-Z", "Monster A-Z"],
  ["Tracking Sheets", "Tracking-B\u00f6gen"],
  ["Running Combat", "Kampf leiten"],
  ["Monster", "Monster"]
]);
const DND5E_HEADING_SCOPE = ".table-of-contents, .journal-sheet, .journal-entry-page, .dnd5e2, #compendium";
const TOC_HEADING_MAP_DE_NORMALIZED = new Map(
  Array.from(TOC_HEADING_MAP_DE.entries(), ([source, target]) => [source.toLowerCase(), target])
);
const BabeleReferenceLabelMap = new Map();
const COMPENDIUM_LABEL_MAP_DE = new Map([
  ["D&D Modern Content", "D&D Moderne Inhalte"],
  ["D&D Legacy Content", "D&D Legacy-Inhalte"],
  ["Character Features", "Charaktermerkmale"],
  ["Items & Spells", "Gegenstände & Zauber"],
  ["Monsters", "Monster"],
  ["Player's Handbook", "Spielerhandbuch"],
  ["Players Handbook", "Spielerhandbuch"]
]);

const SKILL_LABELS_DE = {
  acr: "Akrobatik",
  ani: "Mit Tieren umgehen",
  arc: "Arkane Kunde",
  ath: "Athletik",
  dec: "Taeuschung",
  his: "Geschichte",
  ins: "Motiv erkennen",
  itm: "Einschuechtern",
  inv: "Nachforschungen",
  med: "Heilkunde",
  nat: "Naturkunde",
  per: "Auftreten",
  prc: "Wahrnehmung",
  prf: "Darbietung",
  rel: "Religion",
  slt: "Fingerfertigkeit",
  ste: "Heimlichkeit",
  sur: "Ueberlebenskunst"
};

function isGermanUi() {
  return String(game.i18n?.lang ?? "").toLowerCase().startsWith("de");
}

function isCompendiumTranslationEnabled() {
  return game.settings?.get(MODULE_ID, SETTING_ENABLE_COMPENDIUM_TRANSLATIONS) !== false;
}

function isMetricLengthEnabled() {
  return game.settings?.get("dnd5e", "metricLengthUnits") === true;
}

function shouldNormalizeMetricImports() {
  if (game.system.id !== "dnd5e") return false;
  return isMetricLengthEnabled();
}

function roundMetricValue(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function convertDistanceValue(value, fromUnit, toUnit) {
  const num = Number(value);
  if (!Number.isFinite(num)) return value;

  const from = CONFIG.DND5E?.movementUnits?.[fromUnit]?.conversion;
  const to = CONFIG.DND5E?.movementUnits?.[toUnit]?.conversion;
  if (!Number.isFinite(from) || !Number.isFinite(to) || to === 0) return value;

  return roundMetricValue((num * from) / to);
}

function convertScalarLike(value, fromUnit, toUnit) {
  if (typeof value === "number") return convertDistanceValue(value, fromUnit, toUnit);

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return value;
    if (!/^[-+]?\d+(\.\d+)?$/.test(trimmed)) return value; // Keep formulas as-is.
    const converted = convertDistanceValue(Number(trimmed), fromUnit, toUnit);
    if (!Number.isFinite(converted)) return value;
    return String(converted);
  }

  return value;
}

function normalizeDistanceUnitsInObject(root) {
  if (!root || typeof root !== "object") return 0;

  const DISTANCE_KEYS = ["value", "long", "reach", "size", "width", "height", "distance"];
  let changes = 0;

  const walk = node => {
    if (!node || typeof node !== "object") return;

    if (Array.isArray(node)) {
      for (const entry of node) walk(entry);
      return;
    }

    const rawUnits = typeof node.units === "string" ? node.units.toLowerCase() : null;
    const targetUnit = rawUnits === "ft" ? "m" : rawUnits === "mi" ? "km" : null;

    if (targetUnit) {
      for (const key of DISTANCE_KEYS) {
        if (!(key in node)) continue;
        const original = node[key];
        const converted = convertScalarLike(original, rawUnits, targetUnit);
        if (converted !== original) {
          node[key] = converted;
          changes += 1;
        }
      }

      if (node.units !== targetUnit) {
        node.units = targetUnit;
        changes += 1;
      }
    }

    for (const value of Object.values(node)) walk(value);
  };

  walk(root);
  return changes;
}

function normalizeItemCreateData(source) {
  return normalizeDistanceUnitsInObject(source?.system ?? source);
}

function normalizeActorCreateData(source) {
  let changes = normalizeDistanceUnitsInObject(source?.system ?? source);

  const items = source?.items;
  if (Array.isArray(items)) {
    for (const itemSource of items) {
      changes += normalizeItemCreateData(itemSource);
    }
  }

  return changes;
}

function normalizeLabel(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/\u00e4/g, "ae")
    .replace(/\u00f6/g, "oe")
    .replace(/\u00fc/g, "ue")
    .replace(/\u00df/g, "ss")
    .replace(/[^a-z0-9]+/g, "")
    .trim();
}

function remapLegacyUuid(uuid) {
  const value = String(uuid ?? "");
  // Ist das Spielerhandbuch aktiv, gibt es das Ziel wirklich; dann bleibt der Verweis, wie er ist.
  if (game.modules?.get(PHB_MODULE_ID)?.active) return value;
  for (const [legacyPrefix, modernPrefix] of LEGACY_UUID_PREFIX_MAP.entries()) {
    if (value.startsWith(legacyPrefix)) return `${modernPrefix}${value.slice(legacyPrefix.length)}`;
  }
  return value;
}

function keyVariants(value) {
  const source = String(value ?? "").trim();
  if (!source) return [];
  const lower = source.toLowerCase();
  const compact = lower.replace(/[^a-z0-9]+/g, "");
  const alnum = lower.replace(/[^a-z0-9]+/g, " ").trim();
  return Array.from(new Set([source, lower, compact, alnum]));
}

function addReferenceLabel(source, localized) {
  const local = String(localized ?? "").trim();
  if (!local) return;
  for (const variant of keyVariants(source)) {
    BabeleReferenceLabelMap.set(variant, local);
  }
}

function getReferenceLabel(sourceText) {
  const text = String(sourceText ?? "").trim();
  if (!text) return null;

  const direct = REFERENCE_LABEL_MAP_DE.get(text);
  if (direct) return direct;

  for (const variant of keyVariants(text)) {
    const mapped = BabeleReferenceLabelMap.get(variant);
    if (!mapped) continue;
    if (normalizeLabel(mapped) === normalizeLabel(text)) continue;
    return mapped;
  }

  return null;
}

async function loadReferenceLabelsFromBabele() {
  const files = ["dnd5e.content24.json", "dnd5e.rules.json"];
  for (const file of files) {
    try {
      const response = await fetch(`modules/${MODULE_ID}/babele/${file}`);
      if (!response.ok) continue;
      const data = await response.json();
      const entries = data?.entries ?? {};
      for (const [entryKey, entryValue] of Object.entries(entries)) {
        addReferenceLabel(entryKey, entryValue?.name);
        for (const [pageKey, pageValue] of Object.entries(entryValue?.pages ?? {})) {
          addReferenceLabel(pageKey, pageValue?.name);
        }
      }
    } catch (_err) {
      // Non-fatal: fallback map remains available.
    }
  }
}

function normalizeLegacyUuidsInElement(rootElement) {
  const roots = collectSearchRoots(rootElement);
  if (!roots.length) return 0;

  let changed = 0;
  for (const root of roots) {
    for (const link of root.querySelectorAll(LEGACY_LINK_SELECTOR)) {
      const original = link.dataset?.uuid;
      if (!original) continue;
      const mapped = remapLegacyUuid(original);
      if (mapped === original) continue;
      link.dataset.uuid = mapped;
      changed += 1;
    }
  }

  return changed;
}

function localizeReferenceLabelsInElement(rootElement) {
  const roots = collectSearchRoots(rootElement);
  if (!roots.length) return 0;

  let changed = 0;
  const selector = [
    "a.content-link",
    "a.entity-link",
    "a[data-link]",
    "a[data-uuid]",
    "span.reference"
  ].join(", ");

  for (const root of roots) {
    for (const link of root.querySelectorAll(selector)) {
      const text = String(link.textContent ?? "").trim();
      if (!text) continue;
      const localized = getReferenceLabel(text);
      if (!localized || localized === text) continue;
      link.textContent = localized;
      changed += 1;
    }
  }

  return changed;
}

function localizeOverviewHeadingsInElement(rootElement) {
  const roots = collectSearchRoots(rootElement);
  if (!roots.length) return 0;

  const normalizeDisplayText = value =>
    String(value ?? "")
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();

  let changed = 0;
  const selector = "h1, h2, h3, h4, h5, h6, strong, a, span, p, li, th, td, div";
  for (const root of roots) {
    for (const node of root.querySelectorAll(selector)) {
      const text = String(node.textContent ?? "").trim();
      if (!text || text.length > 80) continue;
      const replacement = TOC_HEADING_MAP_DE_NORMALIZED.get(normalizeDisplayText(text));
      if (!replacement || replacement === text.trim()) continue;
      // Nur in Fenstern von dnd5e und in Journalen. Wörter wie „Spells“ oder „Equipment“
      // stehen auch in Fenstern anderer Module und gehören dort nicht uns.
      if (!node.closest?.(DND5E_HEADING_SCOPE)) continue;
      node.textContent = replacement;
      changed += 1;
    }
  }
  return changed;
}

function collectSearchRoots(rootElement) {
  const roots = [];
  const seen = new Set();

  const addRoot = root => {
    if (!root?.querySelectorAll) return;
    if (seen.has(root)) return;
    seen.add(root);
    roots.push(root);
  };

  addRoot(rootElement);

  if (rootElement?.shadowRoot) addRoot(rootElement.shadowRoot);

  if (rootElement?.querySelectorAll) {
    for (const el of rootElement.querySelectorAll("*")) {
      if (el?.shadowRoot) addRoot(el.shadowRoot);
    }
  }

  return roots;
}

function localizeTocHeading(value) {
  const text = String(value ?? "").trim();
  if (!text) return text;
  return TOC_HEADING_MAP_DE.get(text) ?? text;
}

function localizeCompendiumLabel(value) {
  const text = String(value ?? "").trim();
  if (!text) return text;
  return COMPENDIUM_LABEL_MAP_DE.get(text) ?? text;
}

function localizePackFolderTree(folderNode) {
  if (!folderNode || typeof folderNode !== "object") return;

  if (typeof folderNode.name === "string") {
    folderNode.name = localizeCompendiumLabel(folderNode.name);
  }

  for (const child of folderNode.folders ?? []) {
    localizePackFolderTree(child);
  }
}

function localizeDnd5ePackFoldersConfig() {
  const roots = game.system?.packFolders;
  if (!Array.isArray(roots)) return;
  for (const root of roots) localizePackFolderTree(root);
}

function localizeCompendiumSidebarInElement(rootElement) {
  if (!rootElement?.querySelectorAll) return 0;

  const replaceTextNodeValue = value => {
    let output = value;
    for (const [source, target] of COMPENDIUM_LABEL_MAP_DE.entries()) {
      const escaped = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      output = output.replace(new RegExp(`(^|\\s)${escaped}(?=\\s|$)`), `$1${target}`);
    }
    return output;
  };

  let changed = 0;
  const selectors = [
    "#compendium .directory .folder .folder-header h3",
    "#compendium .directory .folder .folder-header .folder-name",
    "#compendium .directory .folder .folder-name",
    "#compendium .directory .entry-name",
    "#compendium .package .package-title",
    "#compendium .compendium-name",
    "#compendium .folder .folder-header",
    "#compendium .folder .folder-title"
  ].join(", ");

  for (const node of rootElement.querySelectorAll(selectors)) {
    if (!node) continue;

    for (const child of node.childNodes ?? []) {
      if (child.nodeType !== Node.TEXT_NODE) continue;
      const original = String(child.nodeValue ?? "");
      const replaced = replaceTextNodeValue(original);
      if (replaced === original) continue;
      child.nodeValue = replaced;
      changed += 1;
    }

    const direct = String(node.textContent ?? "").trim();
    if (!direct) continue;
    const localized = localizeCompendiumLabel(direct);
    if (localized !== direct && node.childElementCount === 0) {
      node.textContent = localized;
      changed += 1;
    }
  }

  return changed;
}

// Welche Kompendiumsordner gehoeren dem dnd5e-System? Gesammelt wird ueber die Packs
// selbst, nicht ueber ihre Namen: Jeder Ordner, in dem ein Systempack liegt, und dessen
// Elternordner mit dazu — „Items & Spells" steckt in „D&D Modern Content", beide sollen
// uebersetzt werden.
//
// Vorher lief die Umbenennung ueber saemtliche Kompendiumsordner der Welt und ging nach
// dem Namen. Wer selbst einen Ordner „Monsters" oder „Player's Handbook" angelegt hatte,
// fand ihn danach umbenannt — und das wird dauerhaft in die Welt geschrieben. Ein
// Uebersetzungsmodul hat in fremden Ordnern nichts zu suchen (Issue #2).
function dnd5eCompendiumFolderIds() {
  const ids = new Set();
  for (const pack of game.packs ?? []) {
    if (pack.metadata?.packageType !== "system") continue;
    if (pack.metadata?.packageName !== game.system?.id) continue;
    for (let folder = pack.folder; folder; folder = folder.folder) ids.add(folder.id);
  }
  return ids;
}

async function localizeCompendiumFolderDocuments() {
  if (!game.user?.isGM) return 0;

  const eigene = dnd5eCompendiumFolderIds();
  const updates = [];
  for (const folder of game.folders ?? []) {
    if (folder.type !== "Compendium") continue;
    if (!eigene.has(folder.id)) continue;
    const localized = localizeCompendiumLabel(folder.name);
    if (localized === folder.name) continue;
    updates.push({ _id: folder.id, name: localized });
  }

  if (!updates.length) return 0;

  try {
    await Folder.implementation.updateDocuments(updates, { diff: false, render: false });
  } catch (_err) {
    for (const update of updates) {
      const folder = game.folders.get(update._id);
      if (!folder) continue;
      await folder.update({ name: update.name }, { diff: false, render: false });
    }
  }

  ui.compendium?.render(true);
  console.log(`[${MODULE_ID}] Localized compendium folders: ${updates.length}`);
  return updates.length;
}

function patchTableOfContentsCompendiumContext() {
  if (patchTableOfContentsCompendiumContext._installed) return;
  patchTableOfContentsCompendiumContext._installed = true;

  const candidateClasses = new Set();
  for (const packId of ["dnd5e.content24", "dnd5e.rules"]) {
    const appClass = game.packs?.get(packId)?.applicationClass;
    if (appClass) candidateClasses.add(appClass);
  }

  for (const appClass of candidateClasses) {
    const proto = appClass?.prototype;
    if (!proto || proto._deTocHeadingPatchApplied) continue;
    const original = proto._prepareContext;
    if (typeof original !== "function") continue;

    proto._prepareContext = async function patchedPrepareContext(...args) {
      const context = await original.apply(this, args);
      if (!isGermanUi()) return context;

      // Der Patch haengt am Prototyp der Anzeigeklasse, und die gehoert nicht uns: Ein
      // Abenteuermodul mit Buchkompendium bringt dieselbe Klasse mit. Ohne diese Pruefung
      // wuerden dort ebenfalls Kapitelueberschriften uebersetzt, sobald sie zufaellig eine
      // unserer 16 englischen Vorlagen treffen — „Spells", „Equipment", „Feats" (Issue #2).
      const packId = this.document?.pack ?? this.pack ?? null;
      if (typeof packId !== "string" || !packId.startsWith(`${game.system?.id}.`)) return context;

      if (context?.header?.title) context.header.title = localizeTocHeading(context.header.title);
      for (const chapter of context?.chapters ?? []) {
        if (chapter?.name) chapter.name = localizeTocHeading(chapter.name);
        for (const page of chapter?.pages ?? []) {
          if (page?.entry && page?.name) page.name = localizeTocHeading(page.name);
        }
      }
      return context;
    };

    proto._deTocHeadingPatchApplied = true;
  }
}

function installLegacyUuidBridge() {
  if (installLegacyUuidBridge._installed) return;
  installLegacyUuidBridge._installed = true;

  const localizeTree = element => {
    normalizeLegacyUuidsInElement(element);
    localizeReferenceLabelsInElement(element);
    localizeOverviewHeadingsInElement(element);
    localizeCompendiumSidebarInElement(element);
  };

  document.addEventListener(
    "click",
    event => {
      const link = event.target?.closest?.(LEGACY_LINK_SELECTOR);
      if (!link?.dataset?.uuid) return;
      const mapped = remapLegacyUuid(link.dataset.uuid);
      if (mapped !== link.dataset.uuid) link.dataset.uuid = mapped;
    },
    true
  );

  const localizeRenderedApplication = (_app, html) => {
    const element = html?.[0] ?? html?.element?.[0] ?? html?.element ?? html;
    if (!element?.querySelectorAll && !element?.shadowRoot) return;
    localizeTree(element);

    // Some dnd5e apps update content asynchronously after initial render.
    for (const delay of [50, 250, 1000]) {
      window.setTimeout(() => localizeTree(element), delay);
    }
  };

  // Keep V1 + V2 app rendering paths covered.
  Hooks.on("renderApplication", localizeRenderedApplication);
  Hooks.on("renderApplicationV2", localizeRenderedApplication);

  // Some dnd5e table-of-contents blocks are rendered asynchronously after the
  // application render hook. Observe added DOM nodes and localize them on arrival.
  if (!installLegacyUuidBridge._observer && document?.body) {
    installLegacyUuidBridge._observer = new MutationObserver(mutations => {
      for (const mutation of mutations) {
        if (mutation.type === "characterData") {
          const owner = mutation.target?.parentElement;
          if (owner) localizeTree(owner);
          continue;
        }

        for (const node of mutation.addedNodes ?? []) {
          if (node instanceof HTMLElement) localizeTree(node);
        }
      }
    });
    installLegacyUuidBridge._observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  localizeTree(document.body);
}

function patchLegacyTooltipRendering() {
  const proto = JournalEntryPage?.prototype;
  if (!proto || proto._deTooltipPatchApplied) return;

  const original = proto.richTooltip;

  // dnd5e hovert so:  await (doc.richTooltip?.() ?? doc.system?.richTooltip?.() ?? {})
  // Sobald richTooltip auf dem Prototyp existiert, nimmt dnd5e IMMER diesen Zweig; der
  // Rueckfall auf system.richTooltip() findet dann nie mehr statt. Weder der Foundry-Kern
  // noch JournalEntryPage5e definieren richTooltip selbst, `original` ist also undefined.
  // Fuer jede Seite ausserhalb unseres Packs lieferte der Patch damit undefined, dnd5e
  // destrukturierte undefined, und der Tooltip blieb leer (Zustaende, Regeln, Fertigkeiten
  // aus dem deutschen Glossar). Deshalb bauen wir den Rueckfall hier selbst nach.
  const nativeTooltip = async (page, options) => {
    if (typeof original === "function") {
      const r = await original.call(page, options);
      if (r?.content) return r;
    }
    if (typeof page.system?.richTooltip === "function") {
      const r = await page.system.richTooltip(options);
      if (r?.content) return r;
    }
    return null;
  };

  proto.richTooltip = async function richTooltipPatched(enrichmentOptions = {}) {
    const native = await nativeTooltip(this, enrichmentOptions);
    if (this.pack !== MODULE_PACK_COLLECTION) {
      return native ?? {};
    }
    if (native) return native;

    const textEditor = foundry.applications.ux.TextEditor.implementation;
    const enriched = await textEditor.enrichHTML(this.text?.content ?? "", {
      secrets: false,
      relativeTo: this,
      ...enrichmentOptions
    });

    const context = {
      page: this,
      type: game.i18n.localize("DND5E.Skill"),
      content: enriched
    };

    return {
      content: await foundry.applications.handlebars.renderTemplate(
        "systems/dnd5e/templates/journal/page-rule-tooltip.hbs",
        context
      ),
      classes: ["dnd5e-tooltip", "rule-tooltip", "dnd5e2", "themed", "theme-light"]
    };
  };

  proto._deTooltipPatchApplied = true;
}

async function getPack() {
  const pack = game.packs?.get(MODULE_PACK_COLLECTION);
  if (!pack) {
    console.warn(`[${MODULE_ID}] Module compendium pack not found: ${MODULE_PACK_COLLECTION}`);
    return null;
  }
  return pack;
}

async function getTooltipJournal(pack) {
  const index = await pack.getIndex();
  const first = index.contents?.[0] ?? index[0] ?? Array.from(index)[0];
  if (!first?._id) return null;
  return pack.getDocument(first._id);
}

function buildPageBySkill(journal) {
  if (!journal) return null;

  const normalizedSkillByLabel = new Map(
    Object.entries(SKILL_LABELS_DE).map(([skillKey, label]) => [normalizeLabel(label), skillKey])
  );

  const pageBySkill = new Map();
  for (const page of journal.pages) {
    const flagged = page.getFlag?.(MODULE_ID, "skillKey");
    const byName = normalizedSkillByLabel.get(normalizeLabel(page.name));
    const skillKey = flagged || byName;
    if (!skillKey) continue;
    pageBySkill.set(skillKey, page.uuid);
  }

  return pageBySkill;
}

function applySkillReferenceMapping(pageBySkill) {
  if (!pageBySkill?.size) return 0;

  let applied = 0;
  for (const [skillKey, skillConfig] of Object.entries(CONFIG.DND5E?.skills ?? {})) {
    const uuid = pageBySkill.get(skillKey);
    if (!uuid) continue;
    skillConfig.reference = uuid;
    applied += 1;
  }
  return applied;
}

// Biegt condition- und rule-Referenzen des Systems auf das deutsche Glossar um, sodass
// &Reference[...] denselben Weg nimmt wie die @UUID-Verweise im Handbuch. Die Seiten-IDs sind
// identisch mit denen des englischen Systemanhangs, deshalb reicht es, die letzte
// UUID-Komponente in den deutschen Journal-Pfad einzusetzen -- aber nur, wenn diese Seite im
// Glossar wirklich existiert. Fehlt das Handbuch-Modul, bleibt alles bei den englischen
// Referenzen, damit die Verweise nicht ins Leere zeigen.
async function applyGlossaryReferenceMapping() {
  const pack = game.packs?.get(GLOSSARY_PACK);
  if (!pack) {
    console.log(`[${MODULE_ID}] Glossar-Pack nicht gefunden (${GLOSSARY_PACK}); &Reference bleibt englisch.`);
    return 0;
  }

  let journal;
  try {
    journal = await pack.getDocument(GLOSSARY_JOURNAL_ID);
  } catch (_err) {
    journal = null;
  }
  if (!journal) {
    console.warn(`[${MODULE_ID}] Glossar-Journal ${GLOSSARY_JOURNAL_ID} nicht ladbar.`);
    return 0;
  }

  const pageIds = new Set(journal.pages.map(page => page.id));
  const base = `Compendium.${GLOSSARY_PACK}.JournalEntry.${GLOSSARY_JOURNAL_ID}.JournalEntryPage.`;

  const remap = source => {
    // source ist entweder eine UUID (rules) oder ein Objekt mit .reference (conditionTypes)
    const uuid = foundry.utils.getType(source) === "Object" ? source?.reference : source;
    if (typeof uuid !== "string" || !uuid) return null;
    const pageId = uuid.split(".").pop();
    if (!pageIds.has(pageId)) return null;
    return base + pageId;
  };

  let applied = 0;
  for (const config of Object.values(CONFIG.DND5E?.conditionTypes ?? {})) {
    const mapped = remap(config);
    if (mapped && config.reference !== mapped) {
      config.reference = mapped;
      applied += 1;
    }
  }
  const rules = CONFIG.DND5E?.rules ?? {};
  for (const [ruleKey, uuid] of Object.entries(rules)) {
    const mapped = remap(uuid);
    if (mapped && rules[ruleKey] !== mapped) {
      rules[ruleKey] = mapped;
      applied += 1;
    }
  }

  console.log(`[${MODULE_ID}] ${applied} &Reference-Ziele auf das deutsche Glossar umgebogen.`);
  return applied;
}

Hooks.once("init", () => {
  if (game.system.id !== "dnd5e") {
    ui.notifications?.error("This module requires the official dnd5e system.");
    return;
  }

  patchLegacyTooltipRendering();
  console.log(`[${MODULE_ID}] Initialized.`);
});

Hooks.on("preCreateItem", (document, createData) => {
  if (!shouldNormalizeMetricImports()) return;

  const source = foundry.utils.deepClone(createData ?? {});
  const changes = normalizeItemCreateData(source);
  if (changes > 0) document.updateSource(source);
});

Hooks.on("preCreateActor", (document, createData) => {
  if (!shouldNormalizeMetricImports()) return;

  const source = foundry.utils.deepClone(createData ?? {});
  const changes = normalizeActorCreateData(source);
  if (changes > 0) document.updateSource(source);
});

Hooks.once("ready", async () => {
  if (game.system.id !== "dnd5e") return;
  if (!isGermanUi()) return;

  localizeDnd5ePackFoldersConfig();
  await localizeCompendiumFolderDocuments();
  patchTableOfContentsCompendiumContext();

  if (isCompendiumTranslationEnabled()) {
    await loadReferenceLabelsFromBabele();
    installLegacyUuidBridge();
  } else {
    console.log(`[${MODULE_ID}] Additional compendium translations are disabled by world setting.`);
  }

  try {
    await applyGlossaryReferenceMapping();
  } catch (err) {
    console.error(`[${MODULE_ID}] Failed to map &Reference targets to the German glossary`, err);
  }

  try {
    const pack = await getPack();
    if (!pack) return;

    const journal = await getTooltipJournal(pack);
    const pageBySkill = buildPageBySkill(journal);

    if (!pageBySkill?.size) {
      console.warn(`[${MODULE_ID}] No tooltip pages resolved from module compendium.`);
      return;
    }

    const mapped = applySkillReferenceMapping(pageBySkill);
    const expected = Object.keys(SKILL_LABELS_DE).length;
    console.log(`[${MODULE_ID}] Skill tooltip references mapped: ${mapped}/${expected}`);

    if (mapped < expected) {
      const unresolved = Object.keys(SKILL_LABELS_DE).filter(skillKey => !pageBySkill.has(skillKey));
      console.warn(`[${MODULE_ID}] Unresolved skill tooltip pages: ${unresolved.join(", ")}`);
    }
  } catch (err) {
    console.error(`[${MODULE_ID}] Failed to map DE skill tooltip references from module compendium`, err);
  }
});

Hooks.on("renderCompendiumDirectory", (_app, html) => {
  if (game.system.id !== "dnd5e" || !isGermanUi()) return;
  const element = html?.[0] ?? html?.element?.[0] ?? html?.element ?? html;
  if (!element?.querySelectorAll) return;
  localizeCompendiumSidebarInElement(element);
  for (const delay of [50, 250, 1000]) {
    window.setTimeout(() => localizeCompendiumSidebarInElement(element), delay);
  }
});

// dnd5e 6.0 hat 53 Texte inhaltlich geaendert, der Schluessel blieb derselbe. Bei 38 Zielangaben
// ist dabei der Platzhalter {number} weggefallen, bei Remarkable Athlete hat sich die Regel selbst
// geaendert. de.json traegt die Fassung fuer 6.0. Laeuft noch dnd5e 5.x, setzen wir hier die
// bisherige deutsche Fassung wieder ein, damit das Modul in beiden Versionen richtig anzeigt.
const DND5E_5X_TEXTE = {
  "DND5E.ABILITY.SECTIONS.Bonuses.Hint": "Diese Boni gelten für Attributs- und Rettungswürfe, die sich auf {ability} beziehen.",
  "DND5E.ABILITY.SECTIONS.Global.Hint": "Diese Boni gelten für Attributs- und Rettungswürfe, die sich auf beliebige Attribute beziehen.",
  "DND5E.ADVANCEMENT.ItemChoice.FIELDS.restriction.level.Available": "Jede verfügbare Stufe",
  "DND5E.CAST.FIELDS.spell.spellbook.label": "Im Zauberbuch anzeigen",
  "DND5E.CAST.FIELDS.spell.spellbook.hint": "Den Zauber im Zauber Reiter des Charakterbogens anzeigen.",
  "DND5E.FACILITY.Trade.Creatures.Buy": "Ziehe Tiere, die du kaufen möchtest, in die Felder oben, und aktualisiere die Kosten entsprechend unten.",
  "DND5E.FACILITY.Trade.Price.Hint": "Wählen Sie aus, welchen Bestand Sie verkaufen möchten, und geben Sie den Grundpreis oben ein.",
  "DND5E.FlagsRemarkableAthleteHint": "Halber Übungsbonus (aufgerundet) auf körperliche Fertigkeitswürfe und Initiative.",
  "DND5E.TARGET.Type.Ally.Counted.one": "{number} Verbündeter",
  "DND5E.TARGET.Type.Ally.Counted.other": "{number} Verbündete",
  "DND5E.TARGET.Type.Circle.Counted.one": "{number} Kreis",
  "DND5E.TARGET.Type.Circle.Counted.other": "{number} Kreise",
  "DND5E.TARGET.Type.Cone.Counted.one": "{number} Kegel",
  "DND5E.TARGET.Type.Cone.Counted.other": "{number} Kegel",
  "DND5E.TARGET.Type.Creature.Counted.one": "{number} Kreatur",
  "DND5E.TARGET.Type.Creature.Counted.other": "{number} Kreaturen",
  "DND5E.TARGET.Type.CreatureOrObject.Counted.one": "{number} Kreatur oder Objekt",
  "DND5E.TARGET.Type.CreatureOrObject.Counted.other": "{number} Kreaturen oder Objekte",
  "DND5E.TARGET.Type.Cube.Counted.one": "{number} Würfel",
  "DND5E.TARGET.Type.Cube.Counted.other": "{number} Würfel",
  "DND5E.TARGET.Type.Cylinder.Counted.one": "{number} Zylinder",
  "DND5E.TARGET.Type.Cylinder.Counted.other": "{number} Zylinder",
  "DND5E.TARGET.Type.Emanation.Counted.one": "{number} Ausströmung",
  "DND5E.TARGET.Type.Emanation.Counted.other": "{number} Ausströmungen",
  "DND5E.TARGET.Type.Enemy.Counted.one": "{number} Gegner",
  "DND5E.TARGET.Type.Enemy.Counted.other": "{number} Gegner",
  "DND5E.TARGET.Type.Line.Counted.one": "{number} Linie",
  "DND5E.TARGET.Type.Line.Counted.other": "{number} Linien",
  "DND5E.TARGET.Type.Object.Counted.one": "{number} Objekt",
  "DND5E.TARGET.Type.Object.Counted.other": "{number} Objekte",
  "DND5E.TARGET.Type.Radius.Counted.one": "{number} Radius",
  "DND5E.TARGET.Type.Radius.Counted.other": "{number} Radien",
  "DND5E.TARGET.Type.Space.Counted.one": "{number} Feld",
  "DND5E.TARGET.Type.Space.Counted.other": "{number} Felder",
  "DND5E.TARGET.Type.Sphere.Counted.one": "{number} Kugel",
  "DND5E.TARGET.Type.Sphere.Counted.other": "{number} Kugeln",
  "DND5E.TARGET.Type.Special.Counted.one": "{number} {special}",
  "DND5E.TARGET.Type.Special.Counted.other": "{number} {special}",
  "DND5E.TARGET.Type.Square.Counted.one": "{number} Quadrat",
  "DND5E.TARGET.Type.Square.Counted.other": "{number} Quadrate",
  "DND5E.TARGET.Type.Target.Counted.one": "{number} Ziel",
  "DND5E.TARGET.Type.Target.Counted.other": "{number} Ziele",
  "DND5E.TARGET.Type.Wall.Counted.one": "{number} Mauer",
  "DND5E.TARGET.Type.Wall.Counted.other": "{number} Mauern",
  "DND5E.TARGET.Type.WillingCreature.Counted.one": "{number} willige Kreatur",
  "DND5E.TARGET.Type.WillingCreature.Counted.other": "{number} willige Kreaturen",
  "DND5E.TRANSFORM.FIELDS.transform.mode.hint": "Legt fest, wie die Quellkreaturen der Verwandlung ausgewählt werden.",
  "DND5E.TRANSFORM.FIELDS.transform.mode.CR": "Nach Herausforderungsgrad",
  "DND5E.TRANSFORM.FIELDS.transform.mode.Direct": "Per Direktlink",
  "EDITOR.DND5E.Inline.DamageExtended": "<em>Treffer:</em> {damage} Schaden",
  "EDITOR.DND5E.Inline.DamageLong": "{average} ({formula}) {type}",
  "SETTINGS.DND5E.BLOODIED.All": "Anzeigen für Verbündete und Feinde",
  "SETTINGS.DND5E.BLOODIED.Player": "Nur für Verbündete Anzeigen",
  // Unter 5.x ein Text, unter 6.0 ein Block mit Advance und Maintain. de.json kann nur eins tragen.
  "DND5E.Bastion.Confirm": "Einen Bastionszug vorantreiben?"
};

Hooks.once("i18nInit", () => {
  if (game.system?.id !== "dnd5e" || !isGermanUi()) return;
  if (!foundry.utils.isNewerVersion("6.0.0", game.system.version)) return;
  let gesetzt = 0;
  for (const [key, value] of Object.entries(DND5E_5X_TEXTE)) {
    try {
      foundry.utils.setProperty(game.i18n.translations, key, value);
      gesetzt += 1;
    } catch (_err) {
      // Ein Zwischenglied ist kein Objekt; dann bleibt die 6.0-Fassung stehen.
    }
  }
  console.log(`[${MODULE_ID}] dnd5e ${game.system.version}: ${gesetzt} Texte auf die 5.x-Fassung gesetzt.`);
});

// dnd5e 6.1 hat diese Knopftexte in eine Lang- und eine Kurzform geteilt (Full, Short).
// de.json trägt die 6.1-Fassung; vor 6.1 sind es einfache Texte, sonst stünde dort der rohe Schlüssel.
const DND5E_VOR_61_TEXTE = {
  "DND5E.CHATMESSAGE.Button.rollAttack": "Angriff",
  "DND5E.CHATMESSAGE.Button.rollCheck": "Attributswurf",
  "DND5E.CHATMESSAGE.Button.rollDamage": "Schaden",
  "DND5E.CHATMESSAGE.Button.rollFormula": "Würfeln",
  "DND5E.CHATMESSAGE.Button.rollSave": "Rettungswurf",
  "DND5E.CONCENTRATION.Action.Break": "Konzentration beenden",
  "DND5E.CONSUMPTION.Action.ConsumeResource": "Ressource verbrauchen",
  "DND5E.CONSUMPTION.Action.RefundResource": "Ressource zurückerstatten",
  "DND5E.Feature.Species": "Speziesmerkmal",
  "DND5E.HEAL.HealingButton": "Heilung",
  "DND5E.LegendaryResistance.Action.Resist": "Legendäre Resistenz",
  "DND5E.TARGET.Action.PlaceTemplate": "Messschablone platzieren"
};

Hooks.once("i18nInit", () => {
  if (game.system?.id !== "dnd5e" || !isGermanUi()) return;
  if (!foundry.utils.isNewerVersion("6.1.0", game.system.version)) return;
  for (const [key, value] of Object.entries(DND5E_VOR_61_TEXTE)) {
    try {
      foundry.utils.setProperty(game.i18n.translations, key, value);
    } catch (_err) {
      // Ein Zwischenglied ist kein Objekt; dann bleibt die 6.1-Fassung stehen.
    }
  }
});

/*
 * Modesto Condensed hat keine Umlaute und kein ß, aus „Reißenden“ wird dort „Rei~enden“.
 * Die Liste in styles/modesto-font-fix.css hilft nur auf den Bögen, die sie kennt.
 * Foundry lädt Modesto aber per FontFace aus CONFIG.fontDefinitions, und diese Schnitte
 * gehen jeder CSS-Deklaration vor. Deshalb hängt Girassol hier als weiterer Schnitt an
 * Modesto, nur für Ä Ö Ü ä ö ü ß ẞ und die übrigen Buchstaben mit Akzent. Foundry lädt
 * die Schnitte in Listenreihenfolge, der zuletzt geladene gewinnt für seine Zeichen. So gilt
 * es überall, wo Modesto steht, auch in Journalüberschriften und abgelösten Fenstern.
 */
Hooks.once("init", () => {
  const modesto = CONFIG.fontDefinitions?.["Modesto Condensed"];
  if (!Array.isArray(modesto?.fonts)) return;
  const url = `modules/${MODULE_ID}/assets/Girassol-Regular.woff2`;
  if (modesto.fonts.some(f => f.urls?.includes(url))) return;
  for (const weight of ["400", "700"]) {
    modesto.fonts.push({ urls: [url], weight, unicodeRange: "U+00C0-00FF, U+1E9E" });
  }
});

Hooks.once("init", () => willkommenEinrichten());
Hooks.once("ready", () => willkommenZeigen());
