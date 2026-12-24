// Receives the workout log from the app and writes it to a "Log" tab.
// Setup: in your sheet, Extensions > Apps Script, paste this file, then
// Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
const TAB = "Log";
const HEAD = ["Date", "Workout", "Set", "Rounds", "ID"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const entries = JSON.parse(e.postData.contents).entries || [];
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEAD);
    const ids = sheet.getRange(1, HEAD.length, sheet.getLastRow(), 1).getValues().map(r => r[0]);
    const saved = entries.map(x => {
      const row = [new Date(x.ts), text(x.workout), text(x.set), Number(x.rounds), String(x.id)];
      const i = ids.indexOf(String(x.id));
      // same ID again (a retry, or one more round) updates its row instead of adding one
      if (i > 0) sheet.getRange(i + 1, 1, 1, row.length).setValues([row]);
      else { sheet.appendRow(row); ids.push(String(x.id)); }
      return x.id;
    });
    return reply({ ok: true, saved: saved });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// stop a value from being read as a spreadsheet formula
function text(v) {
  const s = String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
