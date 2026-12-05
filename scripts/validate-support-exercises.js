const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const { TextEncoder, TextDecoder } = require("node:util");

const root = path.resolve(__dirname, "..");
const context = { window: {}, Blob, TextEncoder, DataView, Uint8Array, setTimeout };
vm.runInNewContext(fs.readFileSync(path.join(root, "support-exercises.js"), "utf8"), context);
const exercises = context.window.SUPPORT_EXERCISES;
const errors = [];
const required = ["id", "title", "market", "customer", "channel", "category", "issue", "request", "evidence", "policy", "outcome", "priority", "makeSheets", "download"];
const ids = new Set();
const titles = new Set();

if (!Array.isArray(exercises) || exercises.length !== 50) {
  throw new Error(`Expected exactly 50 Excel support exercises; found ${exercises && exercises.length}`);
}

for (const [index, exercise] of exercises.entries()) {
  const label = `exercise ${index + 1}`;
  for (const field of required) {
    if (exercise[field] === undefined || exercise[field] === null || exercise[field] === "") errors.push(`${label} is missing ${field}`);
  }
  if (!["US", "UK"].includes(exercise.market)) errors.push(`${label} has an unsupported market`);
  if (!["P1", "P2", "P3"].includes(exercise.priority)) errors.push(`${label} has an unsupported priority`);
  if (ids.has(exercise.id)) errors.push(`${label} has a duplicate ID`);
  if (titles.has(exercise.title)) errors.push(`${label} has a duplicate title`);
  ids.add(exercise.id);
  titles.add(exercise.title);
  for (const field of ["title", "issue", "request", "evidence", "policy", "outcome"]) {
    if (typeof exercise[field] !== "string" || exercise[field].length < 20) errors.push(`${label} needs specific ${field} content`);
  }
  const sheets = exercise.makeSheets();
  if (sheets.length !== 10) errors.push(`${label} has ${sheets.length} worksheets instead of 10`);
  for (const [sheetIndex, sheet] of sheets.entries()) {
    if (!sheet.name || sheet.name.length > 31) errors.push(`${label}, sheet ${sheetIndex + 1} has an invalid Excel worksheet name`);
    if (!Array.isArray(sheet.headers) || !Array.isArray(sheet.rows) || !sheet.rows.length) {
      errors.push(`${label}, sheet ${sheetIndex + 1} has no tabular exercise content`);
      continue;
    }
    if (!Array.isArray(sheet.editableColumns) || sheet.editableColumns.some(column => column < 0 || column >= sheet.headers.length)) {
      errors.push(`${label}, sheet ${sheetIndex + 1} has invalid answer columns`);
    }
    if (sheet.rows.some(row => row.length !== sheet.headers.length)) errors.push(`${label}, sheet ${sheetIndex + 1} has inconsistent row widths`);
  }
}

for (const file of ["index.html", "en/index.html", "id/index.html"]) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  if (!html.includes('<script src="/support-exercises.js"></script>')) errors.push(`${file} does not load the exercise catalogue`);
  if (!html.includes('case S.view=="exercises":h=exerciseView();break;')) errors.push(`${file} does not route to the exercise view`);
}

async function validateExports() {
  for (const index of [0, exercises.length - 1]) {
    const exercise = exercises[index];
    const sentinel = "Saved workbook response";
    const blob = exercise.download(index === 0 ? { "0:0:2": sentinel } : {});
    const label = `exercise ${index + 1}`;
    if (blob.type !== "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") errors.push(`${label} does not export an XLSX workbook`);
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const view = new DataView(bytes.buffer);
    const decoder = new TextDecoder();
    const files = new Map();
    let offset = 0;
    while (offset + 30 <= bytes.length && view.getUint32(offset, true) === 0x04034b50) {
      const nameLength = view.getUint16(offset + 26, true);
      const extraLength = view.getUint16(offset + 28, true);
      const size = view.getUint32(offset + 18, true);
      const nameStart = offset + 30;
      const name = decoder.decode(bytes.slice(nameStart, nameStart + nameLength));
      const contentStart = nameStart + nameLength + extraLength;
      files.set(name, decoder.decode(bytes.slice(contentStart, contentStart + size)));
      offset = contentStart + size;
    }
    const worksheetCount = Array.from(files.keys()).filter(name => /^xl\/worksheets\/sheet\d+\.xml$/.test(name)).length;
    if (worksheetCount !== 10) errors.push(`${label} XLSX archive contains ${worksheetCount} worksheet files`);
    const workbook = files.get("xl/workbook.xml") || "";
    if ((workbook.match(/<sheet /g) || []).length !== 10) errors.push(`${label} workbook manifest does not declare 10 worksheets`);
    if (index === 0 && !(files.get("xl/worksheets/sheet1.xml") || "").includes(sentinel)) {
      errors.push("Saved in-app answers are not included in the exported workbook");
    }
  }
}

validateExports().then(() => {
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`Validated ${exercises.length} customer support exercises with 10 worksheets each, including XLSX exports.`);
  }
}).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
