/**
 * Google Sheet for the admin.
 * 1. Create a Google Sheet. Menu: Extensions → Apps Script.
 * 2. Delete the old code, paste this file, click Save.
 * 3. Deploy → New deployment → type "Web app".
 *    Execute as: Me.   Who has access: Anyone.   → Deploy → allow access.
 * 4. Copy the Web app URL (ends with /exec) into config.js → SHEET_WEBAPP_URL.
 * The app sends each person's totals here. One row per person, updated each time.
 */
const SHEETS = { 1: 'Group 1', 2: 'Group 2' };

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const g = d.group === 2 ? 2 : 1;
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEETS[g]) || ss.insertSheet(SHEETS[g]);

    const cols = Array.isArray(d.cols) ? d.cols.slice(0, 30) : [];
    const head = ['Name', 'Points', 'Active days']
      .concat(cols.map(c => String(c[0]).slice(0, 40)))
      .concat(['Days 1-30 (2=all, 1=some, 0=none)', 'Last update', 'User ID']);
    const row = [String(d.name || '').slice(0, 40), Number(d.pts) || 0, Number(d.active) || 0]
      .concat(cols.map(c => Number(c[1]) || 0))
      .concat(["'" + String(d.dm || '').slice(0, 30), new Date(), String(d.uid || '').slice(0, 64)]);

    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    sh.setFrozenRows(1);

    const idCol = head.length;
    const last = sh.getLastRow();
    let r = -1;
    if (last > 1) {
      const ids = sh.getRange(2, idCol, last - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) if (ids[i][0] === row[idCol - 1]) { r = i + 2; break; }
    }
    if (r < 0) r = last + 1;
    sh.getRange(r, 1, 1, row.length).setValues([row]);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error: ' + err);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Marathon sheet is working.');
}
