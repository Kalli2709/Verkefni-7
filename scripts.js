/** @typedef {Object} TodoItem
 *  @property {string} text
 *  @property {boolean} finished
 */

/** @type {TodoItem[]} */
let todoList = [];

/** Athugar hvort v sé strengur með efni. 
 *  @param {unknown} v 
 *  @returns {v is string} 
 */
function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

/** Sýnir listann snyrtilega í console. */
function list() {
  if (todoList.length === 0) {
    console.info("📪 Engin verkefni á listanum.");
    return;
  }
  const rows = todoList.map((item, i) => ({
    "#": i + 1,
    Texti: item.text,
    Staða: item.finished ? "✔️ Klárað" : "○ Óklárað",
  }));
  console.table(rows);
}

/** Snýr 1-based eða 0-based inntaki yfir í 0-based index.
 *  @param {unknown} raw
 *  @returns {number|null}
 */
function coerceIndex(raw) {
  let n =
    typeof raw === "number"
      ? raw
      : typeof raw === "string" && raw.trim() !== ""
      ? Number(raw)
      : NaN;

  if (!Number.isFinite(n) || !Number.isInteger(n)) return null;

  const idx = n >= 1 ? n - 1 : n; // leyfum bæði 1-based og 0-based
  if (idx < 0 || idx >= todoList.length) return null;
  return idx;
}

/** Bætir við nýju verkefni.
 *  @param {unknown} [text]
 *  @returns {TodoItem|null}
 */
function createTodoItem(text) {
  let value = text;

  if (typeof value === "undefined") {
    value = prompt("Sláðu inn texta fyrir nýtt verkefni:");
    if (value === null) {
      console.info("Hætt við að bæta við verkefni.");
      return null;
    }
  }

  if (!isNonEmptyString(value)) {
    console.warn("⚠️ Verkefni verður að vera ótómur strengur.");
    return null;
  }

  const item = /** @type {TodoItem} */ ({
    text: String(value).trim(),
    finished: false,
  });

  todoList.push(item);
  console.log("🆕 Bætti við nýju verkefni.");
  return item;
}

/** Snýr stöðu verkefnis (klárað/óklárað).
 *  @param {unknown} n
 */
function toggleFinished(n) {
  if (todoList.length === 0) {
    console.info("📪 Listinn er tómur.");
    return;
  }

  const idx = coerceIndex(n);
  if (idx === null) {
    console.warn("⚠️ Ógilt númer.");
    return;
  }

  const item = todoList[idx];
  item.finished = !item.finished;
  console.log(`${item.finished ? "✔️" : "○"} „${item.text}“ er núna ${item.finished ? "klárað" : "óklárað"}.`);
}

/** Birta einföld tölfræði. */
function stats() {
  const total = todoList.length;
  const finished = todoList.reduce((acc, it) => acc + (it.finished ? 1 : 0), 0);
  const open = total - finished;
  console.log(`Staða — Klárað: ${finished} • Óklárað: ${open} • Samtals: ${total}`);
}

/** Eyðir öllum kláruðum (með staðfestingu). */
function clear() {
  if (todoList.length === 0) {
    console.info("📪 Listinn er nú þegar tómur.");
    return;
  }

  const finishedCount = todoList.reduce((acc, it) => acc + (it.finished ? 1 : 0), 0);
  if (finishedCount === 0) {
    console.info("Engin kláruð verkefni til að eyða.");
    return;
  }

  const ok = confirm(`Eyða ${finishedCount} kláruð${finishedCount === 1 ? "u" : "um"} verkefn${finishedCount === 1 ? "i" : "um"}?`);
  if (!ok) {
    console.info("Hætt við að eyða.");
    return;
  }

  todoList = todoList.filter((it) => !it.finished);
  console.log("🗑️ Eyddi öllum kláruðum verkefnum.");
  list();
}

/** Leiðbeint innsláttarlúppa. */
function start() {
  while (true) {
    const input = prompt("Nýtt verkefni (Cancel til að hætta):");
    if (input === null) break;
    if (!isNonEmptyString(input)) {
      alert("Verkefni verður að hafa texta.");
      continue;
    }
    createTodoItem(input.trim());
  }
  list();
  stats();
}
