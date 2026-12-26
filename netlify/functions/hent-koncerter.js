const SB_URL = "https://" + "nylasnrhshrcinhwcytq.supabase.co";
const SB_KEY = "sb_publishable_sEvpLF3g7HG33mNKzJ2HEg_iuM73-V8";

const SOURCES = [
  { venue: "Loppen", dist: "Christiania", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://loppen.dk" },
  { venue: "Stengade", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://stengade.dk" },
  { venue: "ALICE", dist: "Nørrebro", crew: "Klang & Beton", genre: "Eksperimentelt", url: "https://alicecph.com" },
  { venue: "Lille VEGA", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://vega.dk" },
  { venue: "Ideal Bar", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Pop / R&B", url: "https://vega.dk" },
  { venue: "Basement", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://kk.dk" },
  { venue: "RUST", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://rust.dk" },
  { venue: "BETA", dist: "Amager", crew: "Husets Frivillige Bookere", genre: "Metal", url: "https://amagerbio.dk" },
  { venue: "Hotel Cecil", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Pop / R&B", url: "https://hotelcecil.dk" },
  { venue: "Drop Inn", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://drop-inn.dk" },
  { venue: "Lygten Station", dist: "Nordvest", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://kk.dk" },
  { venue: "Richter", dist: "Storkøbenhavn", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://richter-gladsaxe.dk" },
  { venue: "Kulturhuset Islands Brygge", dist: "Amager", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://kk.dk" },
  { venue: "Hangaren", dist: "Refshaleøen", crew: "Husets Frivillige Bookere", genre: "DJ / Club", url: "https://hangaren.dk" },
  { venue: "Den Grå Hal", dist: "Christiania", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://dengraahal.dk" },
  { venue: "Forbrændingen", dist: "Storkøbenhavn", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://forbraendingen.dk" },
  { venue: "Christianshavns Beboerhus", dist: "Christianshavn", crew: "Husets Frivillige Bookere", genre: "Eksperimentelt", url: "https://beboerhus.dk" },
  { venue: "Studenterhuset", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://studenterhuset.com" },
  { venue: "Templet", dist: "Storkøbenhavn", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://templet.dk" },
  { venue: "Bartof Station", dist: "Frederiksberg", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://bartofstation.dk" },
  { venue: "H15 Scene", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "DJ / Club", url: "https://h15.dk" },
  { venue: "Union", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://kk.dk" },
  { venue: "Urban 13", dist: "Frederiksberg", crew: "Husets Frivillige Bookere", genre: "Rap / Hip-Hop", url: "https://urban13.dk" },
  { venue: "Nemoland", dist: "Christiania", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://nemoland.dk" },
  { venue: "MUVE Stage", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://musikforeningenvesterbro.dk" },
  { venue: "Underwerket", dist: "Valby", crew: "Husets Frivillige Bookere", genre: "Metal", url: "https://underwerket.dk" },
  { venue: "Råhuset", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://kk.dk" },
  { venue: "Huset-KBH / Stairway", dist: "Vanløse", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://kk.dk" },
  { venue: "Kraftwerket", dist: "Valby", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://kk.dk" },
  { venue: "Byhaven", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://byhavenkbh.dk" },
  { venue: "Ungdomshuset (D61)", dist: "Nordvest", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://www.ungdomshuset.dk" },
  { venue: "BRØK", dist: "Nordvest", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://broek.kk.dk/kalender" }

];
const months = {
  jan: "01", januar: "01", january: "01",
  feb: "02", februar: "02", february: "02",
  mar: "03", marts: "03", march: "03",
  apr: "04", april: "04",
  maj: "05", may: "05",
  jun: "06", juni: "06", june: "06",
  jul: "07", juli: "07", july: "07",
  aug: "08", august: "08",
  sep: "09", sept: "09", september: "09",
  okt: "10", oct: "10", oktober: "10", october: "10",
  nov: "11", november: "11",
  dec: "12", december: "12"
};

function parseDate(txt) {
  const now = new Date();
  const curY = now.getFullYear();
  const curM = now.getMonth() + 1;
  let m = txt.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) return m[0];
  m = txt.match(/(\d{1,2})[\.\/-](\d{1,2})[\.\/-](\d{2,4})/);
  if (m) {
    const y = m[3].length === 2 ? "20" + m[3] : m[3];
    return `${y}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  }
  const mPat = "(januar|jan|februar|feb|marts|march|mar|april|apr|maj|may|juni|june|jun|juli|july|jul|august|aug|september|sept|sep|oktober|october|okt|oct|november|nov|december|dec)";
  m = txt.toLowerCase().match(new RegExp(`(\\d{1,2})\\.?\\s*${mPat}\\.?\\s*(\\d{4})?`));
  if (m) {
    const mo = months[m[2]];
    const y = m[3] ? Number(m[3]) : (Number(mo) < curM - 1 ? curY + 1 : curY);
    return `${y}-${mo}-${m[1].padStart(2, "0")}`;
  }
  m = txt.toLowerCase().match(new RegExp(`${mPat}\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s*(\\d{4})?`));
  if (m) {
    const mo = months[m[1]];
    const y = m[3] ? Number(m[3]) : (Number(mo) < curM - 1 ? curY + 1 : curY);
    return `${y}-${mo}-${m[2].padStart(2, "0")}`;
  }
  return null;
}

function cleanTxt(raw) {
  return raw.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#038;/g, "&").replace(/&quot;/g, '"').replace(/&#8211;|&ndash;/g, "-").replace(/\s+/g, " ").trim();
}

const BAD_TITLES = /^(LÆS MERE|READ MORE|KØB BILLET|TICKETS|PROGRAM|INFO|KONCERT|EVENTS|GOOGLE CALENDAR|ICS|VIEW EVENT|SE EVENT|MORE INFO|SOLD OUT|UDSOLGT|INFO\/BILLETTER|INFO\/BILLETTER >|TICKETS AT THE DOOR|NYHED!|SHOW|COMEDY|LIVE|FLYTTET|VENTELISTE|FÅ BILLETTER|CONTINUE READING|READ MORE →|LÆS MERE HER|NÆSTE)$/;

const handler = async function () {
  const today = new Date().toISOString().slice(0, 10);
  const maxDateObj = new Date();
  maxDateObj.setMonth(maxDateObj.getMonth() + 3);
  const maxDate = maxDateObj.toISOString().slice(0, 10);

  const hdr = { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json", "Prefer": "resolution=merge-duplicates" };
  let existing = [];
  try {
    const r = await fetch(`${SB_URL}/rest/v1/events?select=*`, { headers: hdr });
    if (r.ok) existing = await r.json();
  } catch (e) {}

  const byKey = new Map();
  existing.forEach(x => {
    const k = `${(x.data?.venue || "").toLowerCase()}|${x.data?.date}|${(x.data?.title || "").toLowerCase().replace(/[^a-z0-9æøå]/g, "").slice(0, 16)}`;
    byKey.set(k, x);
  });

  const htmlCache = new Map();
  let added = 0;

  for (const src of SOURCES) {
    try {
      let html = htmlCache.get(src.url);
      if (html === undefined) {
        const res = await fetch(src.url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; KBH-Undergrund/1.0)" } });
        html = res.ok ? await res.text() : "";
        htmlCache.set(src.url, html);
      }
      if (!html) continue;

      const blocks = html.match(/<(article|li|div|tr)[^>]*>[\s\S]{40,8000}?<\/\1>/gi) || [];

      for (const b of blocks) {
        if (src.venue === "Hotel Cecil" && /\bCOMEDY\b/i.test(b)) continue;
        if (src.venue === "RUST" && /RUST NATKLUB/i.test(b)) continue;
        if (src.venue === "Ungdomshuset (D61)" && /LEGESTUE|STYRKETRÆNING|MANDAGSMØDE|SPILCAFÉ|FOLKEKØKKEN/i.test(b)) continue;
        if (src.venue === "BRØK" && /YOGA|KERAMIK|DREJEKURSUS|BABY|TUMLINGE|DUKKETEATER|LEGESTUE|BARSEL|OMVISNING|BILLEDVÆRKSTED|BRODERI|FARVEGRAFIK/i.test(b)) continue;
        if (src.url === "https://vega.dk") {
          if (/RUNDVISNING|VEGA BACKSTAGE/i.test(b)) continue;
          if (src.venue === "Ideal Bar" && !/Ideal Bar/i.test(b)) continue;
          if (src.venue === "Lille VEGA" && /Ideal Bar/i.test(b)) continue;
        }

        const d = parseDate(b);
        if (!d || d < today || d > maxDate) continue;

        let title = "";
        const heads = b.match(/<(h[1-4]|a|strong)[^>]*>([\s\S]{3,140}?)<\/\1>/gi) || [];
        for (const hTag of heads) {
          const cand = cleanTxt(hTag).toUpperCase();
          if (cand.length >= 3 && cand.length <= 90 && !BAD_TITLES.test(cand) && !/^\d{1,2}[\.\/-]\d{1,2}/.test(cand) && !/^(MAN|TIR|ONS|TOR|TORS|FRE|LØR|SØN|MON|TUE|WED|THU|FRI|SAT|SUN|JANUAR|FEBRUAR|MARTS)/i.test(cand)) {
            title = cand;
            break;
          }
        }
        if (!title) continue;

        const key = `${src.venue.toLowerCase()}|${d}|${title.toLowerCase().replace(/[^a-z0-9æøå]/g, "").slice(0, 16)}`;
        const tm = b.match(/\b([01]\d|2[0-3])[:\.]([0-5]\d)\b/);
        const time = tm ? `${tm[1]}:${tm[2]}` : "20:00";
        const pm = b.match(/(?:dk|dkk)?\s*(\d{2,3})\s*(?:kr|dkk|,-)/i);
        const price = /gratis|free entry|fri entr/i.test(b) ? 0 : (pm ? Number(pm[1]) : undefined);

        let desc = "";
        const ps = b.match(/<p[^>]*>([\s\S]{25,280}?)<\/p>/gi) || [];
        for (const pTag of ps) {
          const cand = cleanTxt(pTag);
          if (cand.length >= 25 && cand.toLowerCase() !== title.toLowerCase() && !/^(døre|doors|entré|pris|kr\.|dkk|google calendar|posted on|\d{1,2}[\.:]\d{2})/i.test(cand)) {
            desc = cand.slice(0, 220);
            break;
          }
        }

        const prev = byKey.get(key);
        if (prev) {
          if ((prev.data.price == null && price != null) || (!prev.data.desc && desc)) {
            const updated = { ...prev.data, price: price != null ? price : prev.data.price, time: tm ? time : prev.data.time, desc: desc || prev.data.desc, descEn: desc || prev.data.descEn };
            await fetch(`${SB_URL}/rest/v1/events`, { method: "POST", headers: hdr, body: JSON.stringify({ id: prev.id, data: updated }) });
            byKey.set(key, { id: prev.id, data: updated });
          }
          continue;
        }

        const id = Date.now() + Math.floor(Math.random() * 100000);
        const ev = { id, date: d, time, title, venue: src.venue, dist: src.dist, crew: src.crew, genre: src.genre, feat: false, url: src.url, desc, descEn: desc };
        if (price != null) ev.price = price;

        await fetch(`${SB_URL}/rest/v1/events`, { method: "POST", headers: hdr, body: JSON.stringify({ id, data: ev }) });
        byKey.set(key, { id, data: ev });
        added++;
      }
    } catch (e) {}
  }

  const cutObj = new Date();
  cutObj.setDate(cutObj.getDate() - 7);
  const cutDate = cutObj.toISOString().slice(0, 10);
  for (const x of existing) {
    if (x.data?.date && x.data.date < cutDate) {
      await fetch(`${SB_URL}/rest/v1/events?id=eq.${x.id}`, { method: "DELETE", headers: hdr });
    }
  }

  return { statusCode: 200, body: JSON.stringify({ ok: true, added }) };
};

exports.handler = handler;
exports.config = { schedule: "0 3 * * *" };
