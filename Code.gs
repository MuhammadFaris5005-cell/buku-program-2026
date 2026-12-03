/**
 * SISTEM KEHADIRAN IBU BAPA
 * Majlis Anugerah Kecemerlangan 2026, SRAB Johor Bahru
 *
 * CARA PASANG (sekali sahaja):
 * 1. Buat Google Sheet baharu dalam akaun Google sekolah,
 *    namakan "Kehadiran Majlis Anugerah 2026".
 * 2. Menu Extensions > Apps Script. Padam semua kod, tampal fail ini, Save.
 * 3. Pilih fungsi "setup" di bar atas, tekan Run, benarkan akses (Allow).
 *    Tab "Kehadiran" dan "Semakan" akan dibina.
 * 4. Deploy > New deployment > jenis "Web app":
 *      Execute as: Me
 *      Who has access: Anyone
 *    Tekan Deploy, salin URL yang berakhir dengan /exec.
 * 5. Tampal URL itu dalam index.html pada baris:  const CONFIG = { SCRIPT_URL: "" };
 *
 * Guru menyemak kehadiran di tab "Semakan" (boleh dibuka dalam aplikasi Google Sheets).
 */

const TZ = "Asia/Kuala_Lumpur";
const SHEET_REKOD = "Kehadiran";
const SHEET_SEMAK = "Semakan";

const PENERIMA = [
 [
  "ARIQ MATEEN BIN MOHD ZULFADLI",
  "KSSA Terbaik 1 Bukhari"
 ],
 [
  "ZAKWAN BIN MUHAMMAD ZIKRI",
  "KSSA Terbaik 1 Bukhari"
 ],
 [
  "ABDUL QADIR BIN ABDUL RAHIM",
  "KSSA Terbaik 1 Bukhari"
 ],
 [
  "AYDEN MALEEQ BIN AZRUL NIZAM",
  "KSSA Terbaik 1 Muslim"
 ],
 [
  "NUR AZIMAH SAFIYA BINTI AZIZUL",
  "KSSA Terbaik 1 Muslim"
 ],
 [
  "WAN NUR ZAFIRAH HANNAH BINTI WAN ZAINUDDIN",
  "KSSA Terbaik 1 Muslim; Kehadiran Terbaik Tahun 1 Muslim"
 ],
 [
  "MUHAMMAD LUQMAN BIN MOHAMAD YAZID",
  "KSSA Terbaik 2 Nasaie"
 ],
 [
  "MARYAM ARISSA BINTI MOHAMAD ASNAWI",
  "KSSA Terbaik 2 Nasaie"
 ],
 [
  "SITI SYAFIQAH HUSNA BINTI SALLEHUDIN",
  "KSSA Terbaik 2 Nasaie"
 ],
 [
  "MUHAMMAD FATEH ZAKWAN BIN MOHD NOR RIZWAN",
  "KSSA Terbaik 2 Baihaqi"
 ],
 [
  "MUHAMMAD AAKIF BIN MOHD ALMI",
  "KSSA Terbaik 2 Baihaqi"
 ],
 [
  "NUR FATHIAH BASYIRAH BINTI MOHAMAD FAZLI",
  "KSSA Terbaik 2 Baihaqi"
 ],
 [
  "MUHAMMAD ARIQIN BIN ARIF",
  "KSSA Terbaik 3 Hanafi"
 ],
 [
  "IZZ NURIEL BIN MOHAMAD HAFIZI",
  "KSSA Terbaik 3 Hanafi"
 ],
 [
  "MUHAMMAD AKIF RAIHAN BIN MOHD REDZWAN",
  "KSSA Terbaik 3 Hanafi"
 ],
 [
  "QUDMA AWFAA BINTI HILMI",
  "KSSA Terbaik 3 Hambali"
 ],
 [
  "ABQORI HAFIZ BIN MOHD HIRZI",
  "KSSA Terbaik 3 Hambali"
 ],
 [
  "MUHAMMAD UWAIS AL QORNI BIN ISMAIL",
  "KSSA Terbaik 3 Hambali"
 ],
 [
  "DILSHATH TASMEERA BINTI MOHD FAIZAL",
  "KSSA Terbaik 4 Tabrani"
 ],
 [
  "AISYAH HUMAIRA BINTI ABD HAYY TAUFIQ",
  "KSSA Terbaik 4 Tabrani"
 ],
 [
  "NABIHAN RANA BINTI NAZARUDDIN",
  "KSSA Terbaik 4 Tabrani"
 ],
 [
  "MUHAMMAD WAZIF ZHAFRAN BIN ABDUL RAZIF",
  "KSSA Terbaik 4 Tirmidzi"
 ],
 [
  "NUHA BINTI HAIRUN FAZREN",
  "KSSA Terbaik 4 Tirmidzi"
 ],
 [
  "UNGKU MOHAMAD NABHAN BIN UNGKU MOHAMAD NABIL",
  "KSSA Terbaik 4 Tirmidzi"
 ],
 [
  "AISYAH BINTI AB MUSTAQIM",
  "KSSA Terbaik 5 Ibnu Abbas"
 ],
 [
  "MUHAMMAD ADAM HARIZ BIN MOHD RAHIZ",
  "KSSA Terbaik 5 Ibnu Abbas"
 ],
 [
  "DHIA NUR YUSRA BINTI MOHD KAMARUZAMAN",
  "KSSA Terbaik 5 Ibnu Abbas"
 ],
 [
  "AMMAR ZAFRAN BIN AZRYZAL",
  "KSSA Terbaik 5 Ibnu Majah; Sains Terbaik Tahun 5"
 ],
 [
  "NUR AWLIYA ZULAIKHA BINTI MOHD SUHAIMI",
  "KSSA Terbaik 5 Ibnu Majah"
 ],
 [
  "RAID AZKA BIN AZIZI",
  "KSSA Terbaik 5 Ibnu Majah; Matematik Terbaik Tahun 5"
 ],
 [
  "SARA KHADEEJA BINTI MUHAMMAD FAIQ",
  "Bahasa Melayu Terbaik Tahun 5"
 ],
 [
  "ADREANA BINTI MOHD ISMAIL",
  "Bahasa Melayu Terbaik Tahun 5; Sains Terbaik Tahun 5"
 ],
 [
  "RUQAYYAH IMANI BINTI MUHAMMAD FAHMI",
  "Bahasa Melayu Terbaik Tahun 5"
 ],
 [
  "NUR KAYYISA SOFIA SUHAIMI BINTI ABDUL SHAHID",
  "Bahasa Melayu Terbaik Tahun 5"
 ],
 [
  "MUHAMMAD FALIH ASSOBIR BIN MHD FAHRUL ALIMI",
  "Bahasa Melayu Terbaik Tahun 5; NILAM Terbaik Tahap 2"
 ],
 [
  "AMNA MARYAM BINTI NORZAMIRSAUFI",
  "Bahasa Inggeris Terbaik Tahun 5"
 ],
 [
  "FREDELLA ADELIA BINTI FAEZAN ARMIE",
  "Bahasa Inggeris Terbaik Tahun 5"
 ],
 [
  "ADAM SUFI BIN KAMARUL HASNAN",
  "Matematik Terbaik Tahun 5"
 ],
 [
  "MUHAMMAD ADAM MIKHAIL BIN SYUKRI",
  "Matematik Terbaik Tahun 5"
 ],
 [
  "MUHAMMAD AL-FATEH BIN MAHDZIR",
  "Matematik Terbaik Tahun 5"
 ],
 [
  "NUR AISHAH HUMAIRA BINTI MOHD SABREE",
  "Sains Terbaik Tahun 5; Kehadiran Terbaik Tahun 5 Ibnu Abbas"
 ],
 [
  "HANA IMANI BINTI MUHAMMAD HASBULLAH",
  "Bahasa Melayu Terbaik Tahun 6"
 ],
 [
  "NUR NAWRAH BINTI MOHD FIRDAUS AKMAL",
  "Bahasa Melayu Terbaik Tahun 6; Sains Terbaik Tahun 6"
 ],
 [
  "SITI SYAFIQAH DAYANA BINTI SALLEHUDIN",
  "Bahasa Melayu Terbaik Tahun 6"
 ],
 [
  "HANEEN FAQEEHAH BINTI WAN MOHAMAD HELMI",
  "Bahasa Inggeris Terbaik Tahun 6; Sains Terbaik Tahun 6"
 ],
 [
  "MUHAMMAD KHAIRUL NAIM BIN KHAIRUL NIZAM",
  "Bahasa Inggeris Terbaik Tahun 6"
 ],
 [
  "MUHAMMAD NAZIR BIN SHAHARUDIN",
  "Bahasa Inggeris Terbaik Tahun 6"
 ],
 [
  "NUR DHIYA ALISHA BINTI MD SANI",
  "Matematik Terbaik Tahun 6; Kehadiran Terbaik Tahun 6 Syafie"
 ],
 [
  "QAYL ANAQI BIN HILMI",
  "Matematik Terbaik Tahun 6"
 ],
 [
  "DAENG NEDEEM KHALISH BIN EMBOK NANDIK",
  "Matematik Terbaik Tahun 6; Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan"
 ],
 [
  "MUHAMMAD KHALIS AMMAR BIN KHAIRUL ANUAR",
  "Matematik Terbaik Tahun 6"
 ],
 [
  "ZARA NUR AINA BINTI ZULFAKAR",
  "Matematik Terbaik Tahun 6; Kehadiran Terbaik Tahun 6 Maliki"
 ],
 [
  "AAIRA AMANDA BINTI AMIRUL ASHRAF",
  "NILAM Terbaik Tahap 1"
 ],
 [
  "MUHAMMAD AMIRUL ARIF BIN MOHD ZAILANI",
  "Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan"
 ],
 [
  "DARWISY ASYRAAF BIN MUHAMAD POZIE",
  "Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan"
 ],
 [
  "MUHAMMAD AMJAD WAFIY BIN MUHAMMAD FARIQ",
  "Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan"
 ],
 [
  "MUHAMMAD AMMAR FARUQ BIN ZULAZLAN",
  "Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan"
 ],
 [
  "MUHAMMAD HARITH GHAZI BIN MOHD FARID",
  "Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan"
 ],
 [
  "AHMED ZEIN BIN KAMARUL AKMAL",
  "Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan; Pencapaian PAJSK Tertinggi Tahun 5"
 ],
 [
  "AMIN WAFIY BIN AFIQ IZAT",
  "Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan"
 ],
 [
  "FATEH WIJDAN BIN FARIQ MUHRIZ",
  "Pencapaian Tertinggi Kokurikulum Nasyid Peringkat Kebangsaan"
 ],
 [
  "ARFA HADIF BIN ANIF",
  "Pencapaian Tertinggi Kokurikulum TKRS Peringkat Kebangsaan"
 ],
 [
  "AZZUBAYR BIN IMRAN",
  "Pencapaian Tertinggi Kokurikulum Catur Peringkat MSSM"
 ],
 [
  "NUR AFRINA BINTI MOHD RAHMAT",
  "Pencapaian Tertinggi Kokurikulum Catur Peringkat MSSM; Lonjakan Prestasi Kokurikulum Catur (sukma); Wirawati SRAB 2026"
 ],
 [
  "MIFTAHUL AISYAH BINTI MOHD NUR AL SUFI",
  "Pencapaian Tertinggi Kokurikulum Catur Peringkat MSSM"
 ],
 [
  "MUHAMMAD AYUB BIN MOHD NUR AL SUFI",
  "Lonjakan Prestasi Kokurikulum Catur (antarabangsa); Wira SRAB 2026"
 ],
 [
  "ANAS ABDULLAH FURQAN BIN MUHD KHAIRURIJAL",
  "Pencapaian PAJSK Tertinggi Tahun 4"
 ],
 [
  "NUR ZAHRA SOFEA BINTI MOHD RAZIF",
  "Pencapaian PAJSK Tertinggi Tahun 6"
 ],
 [
  "MOHAMAD AMMAR ZAHIRULHAQ BIN MOHAMAD ZARQANI",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "MUHAMMAD FAATEH BIN MOHD HANIS",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "MUHAMMAD AMMAR BIN MIFTAHULKHAIR",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "MUHAMMAD MURSYID UMAR BIN MOHD KAMARUZAMAN",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "MUHAMMAD NAZIF NABHAN BIN MOHD AZHAN",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "JAZZMINE HANNA BINTI ABDUL FATAH",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "NAURAH RAYYANI BINTI MIRZA AMIN",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "NUR ALYA DAMIA BINTI YAZID",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "NUR ARIFA BINTI AHMAD SAFRIZ",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "NUR NIA RAMADHANI BINTI MOHD FARIS",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "AHMAD ZAHID NAJMUDDIN BIN MOHD SUHAIMI",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "NUR SURFINA ALISHA BINTI MOHD SOLLIHIN",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "NURUL DHIYA ZAFIRA BINTI MOHD FARHAN",
  "9A SDEA 2025 (Daerah JB)"
 ],
 [
  "JANNAH AZZAHRAA BINTI ANIZAN",
  "Kehadiran Terbaik Tahun 1 Bukhari"
 ],
 [
  "MUHAMMAD IRFAN ALIFF BIN MOHD AFFEZ",
  "Kehadiran Terbaik Tahun 1 Bukhari"
 ],
 [
  "AMINAH ANNISA BINTI MOHD AHMFIRDAUS",
  "Kehadiran Terbaik Tahun 1 Muslim"
 ],
 [
  "ANNUR LAILA BINTI NORAZWAN",
  "Kehadiran Terbaik Tahun 2 Nasaie"
 ],
 [
  "HELENA IRDINA BINTI MUHAMMAD NAZRI",
  "Kehadiran Terbaik Tahun 2 Nasaie"
 ],
 [
  "KHAIRAH HUMAIRAH BINTI MOHAMAD IZZUDDIN",
  "Kehadiran Terbaik Tahun 2 Baihaqi"
 ],
 [
  "NUR ARISSA MIKAYLA BINTI MOHD FAUZE",
  "Kehadiran Terbaik Tahun 2 Baihaqi"
 ],
 [
  "NURIN DARWISYAH BINTI MOHAMMAD KHAIRUL NIZAR",
  "Kehadiran Terbaik Tahun 2 Baihaqi"
 ],
 [
  "SITI SYAFIQAH HUMAIRA BINTI SALLEHUDIN",
  "Kehadiran Terbaik Tahun 3 Hambali"
 ],
 [
  "MUHAMMAD IQBAL AKIFF BIN MOHD AFFEZ",
  "Kehadiran Terbaik Tahun 3 Hanafi"
 ],
 [
  "HANNAH HUMAIRAH BINTI MUHAMAD IDRUS",
  "Kehadiran Terbaik Tahun 4 Tabrani"
 ],
 [
  "AHMAD AKASYAH BIN AHMAD ASIF",
  "Kehadiran Terbaik Tahun 4 Tirmidzi"
 ],
 [
  "AHMAD AKRAM BIN MOHD NASIR",
  "Kehadiran Terbaik Tahun 4 Tirmidzi"
 ],
 [
  "MOHAMAD IBBRAHIEM FAYYAD BIN NURDY EDDIWAN",
  "Kehadiran Terbaik Tahun 4 Tirmidzi"
 ],
 [
  "MAWAR BINTI KHAIRUL AZHARIZAN",
  "Kehadiran Terbaik Tahun 5 Ibnu Majah"
 ],
 [
  "AIRISH NUR ZAHIRAH BINTI MOHD ZAMRI",
  "Kehadiran Terbaik Tahun 6 Syafie"
 ],
 [
  "AISH AMMAR BIN ADAM",
  "Kehadiran Terbaik Tahun 6 Syafie"
 ],
 [
  "DALEEYA HUMAIRA BINTI MOHAMAD SHAHZREEN",
  "Kehadiran Terbaik Tahun 6 Syafie"
 ],
 [
  "MUHAMMAD AIDIL ZAFRAN BIN MOHD ZAHAR",
  "Kehadiran Terbaik Tahun 6 Syafie"
 ],
 [
  "NUR SYAZWANA BINTI ABDUS SHAHID",
  "Kehadiran Terbaik Tahun 6 Maliki"
 ]
];

function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TZ);

  // Tab rekod mentah
  let k = ss.getSheetByName(SHEET_REKOD) || ss.insertSheet(SHEET_REKOD, 0);
  if (k.getLastRow() === 0) {
    k.appendRow(["Masa Daftar", "Nama Murid", "Penerima Anugerah?", "Nama Ibu Bapa / Penjaga", "Hubungan", "Bil. Hadir", "ID"]);
  }
  k.setFrozenRows(1);
  k.getRange("1:1").setFontWeight("bold").setBackground("#0b3a3f").setFontColor("#f0c64a");
  k.getRange("A:A").setNumberFormat("dd/mm/yyyy hh:mm");
  k.setColumnWidth(2, 320); k.setColumnWidth(4, 240); k.hideColumns(7);

  // Tab semakan guru
  let s = ss.getSheetByName(SHEET_SEMAK) || ss.insertSheet(SHEET_SEMAK, 0);
  s.clear(); s.clearConditionalFormatRules();
  const n = PENERIMA.length, last = 4 + n;
  s.getRange("A1").setValue("SEMAKAN KEHADIRAN IBU BAPA PENERIMA ANUGERAH 2026").setFontWeight("bold").setFontSize(13);
  s.getRange("A2").setFormula('="Hadir: "&COUNTIF(D5:D' + last + ',"HADIR")&" / ' + n + ' murid   |   Jumlah tetamu berdaftar: "&SUM(Kehadiran!F2:F)&" orang   |   Pendaftaran bukan penerima: "&COUNTIF(Kehadiran!C2:C,"Tidak")');
  s.getRange("A4:F4").setValues([["Bil", "Nama Murid", "Anugerah", "Status", "Bil. Hadir", "Masa Daftar"]])
    .setFontWeight("bold").setBackground("#0b3a3f").setFontColor("#f0c64a");
  const vals = [], fD = [], fE = [], fF = [];
  PENERIMA.forEach((p, i) => {
    const r = 5 + i;
    vals.push([i + 1, p[0], p[1]]);
    fD.push(['=IF(COUNTIF(Kehadiran!B:B,B' + r + ')>0,"HADIR","BELUM")']);
    fE.push(['=SUMIF(Kehadiran!B:B,B' + r + ',Kehadiran!F:F)']);
    fF.push(['=IF(D' + r + '="HADIR",MINIFS(Kehadiran!A:A,Kehadiran!B:B,B' + r + '),"")']);
  });
  s.getRange(5, 1, n, 3).setValues(vals);
  s.getRange(5, 4, n, 1).setFormulas(fD);
  s.getRange(5, 5, n, 1).setFormulas(fE);
  s.getRange(5, 6, n, 1).setFormulas(fF).setNumberFormat("hh:mm");
  s.setFrozenRows(4);
  s.setColumnWidth(1, 40); s.setColumnWidth(2, 330); s.setColumnWidth(3, 330); s.setColumnWidth(4, 80);
  s.getRange(5, 3, n, 1).setWrap(true);
  const st = s.getRange(5, 4, n, 1);
  s.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo("HADIR").setBackground("#c8efd4").setFontColor("#14612f").setBold(true).setRanges([st]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo("BELUM").setBackground("#fde2e1").setFontColor("#9b1c1c").setRanges([st]).build()
  ]);
  if (typeof s.getRange("A4").createFilter === "function" && !s.getFilter()) s.getRange(4, 1, n + 1, 6).createFilter();

  const def = ss.getSheetByName("Sheet1") || ss.getSheetByName("Helaian1");
  if (def && def.getLastRow() === 0 && ss.getSheets().length > 2) ss.deleteSheet(def);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const d = JSON.parse(e.postData.contents || "{}");
    if (d.web) return out({ ok: true });                 // perangkap spam
    const clean = (v, max) => {
      let t = String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);
      if (/^[=+\-@]/.test(t)) t = "'" + t;               // elak formula disuntik
      return t;
    };
    const murid = clean(d.murid, 90).toUpperCase();
    const nama = clean(d.nama, 80);
    const hubSah = ["Bapa", "Ibu", "Penjaga"].filter(v => String(d.hubungan || "").indexOf(v) >= 0);
    const hub = hubSah.length ? hubSah.join(" & ") : "Penjaga";
    const bil = Math.min(6, Math.max(1, parseInt(d.bil, 10) || 1));
    const id = clean(d.id, 40);
    if (!murid || nama.length < 3) return out({ ok: false, error: "Maklumat tidak lengkap" });

    const k = SpreadsheetApp.getActive().getSheetByName(SHEET_REKOD);
    if (id && k.getLastRow() > 1) {
      const dup = k.getRange(2, 7, k.getLastRow() - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
      if (dup) return out({ ok: true, dup: true });
    }
    k.appendRow([new Date(), murid, d.penerima ? "Ya" : "Tidak", nama, hub, bil, id]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out({ ok: true, app: "Kehadiran Majlis Anugerah Kecemerlangan 2026" });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
