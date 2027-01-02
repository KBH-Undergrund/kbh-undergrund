const SOURCES = [
  { venue: "Loppen", dist: "Christiania", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://loppen.dk/kalender" },
  { venue: "Beta", dist: "Amager", crew: "Husets Frivillige Bookere", genre: "Metal", url: "https://beta2300.dk/program" },
  { venue: "Stengade", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://stengade.dk/program" },
  { venue: "Råhuset", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Indie", url: "https://raahuset.dk/program" },
  { venue: "Rust", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Rap / Hip-Hop", url: "https://rust.dk/koncerter" },
  { venue: "ALICE", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Eksperimentelt", url: "https://alicecph.com" },
  { venue: "Lille VEGA", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://vega.dk" },
  { venue: "Ideal Bar", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Rap / Hip-Hop", url: "https://vega.dk" },
  { venue: "Hotel Cecil", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://hotelcecil.dk" },
  { venue: "Byhaven", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://byhavenkbh.dk" },
  { venue: "Basement", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://basementkbh.dk" },
  { venue: "Mayhem", dist: "Østerbro", crew: "Husets Frivillige Bookere", genre: "Eksperimentelt", url: "https://mayhemkbh.dk" },
  { venue: "Underwerket", dist: "Valby", crew: "Husets Frivillige Bookere", genre: "Metal", url: "https://underwerket.dk" },
  { venue: "Lygtens Kro", dist: "Nordvest", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://lygtenskro.dk" },
  { venue: "Lygten Station", dist: "Nordvest", crew: "Husets Frivillige Bookere", genre: "Eksperimentelt", url: "https://lygtenstation.dk" },
  { venue: "Templet", dist: "Storkøbenhavn", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://templet.dk" },
  { venue: "Richter", dist: "Storkøbenhavn", crew: "Husets Frivillige Bookere", genre: "Metal", url: "https://richter-gladsaxe.dk" },
  { venue: "Kulturhuset Islands Brygge", dist: "Amager", crew: "Husets Frivillige Bookere", genre: "Indie", url: "https://k-i-b.dk" },
  { venue: "Bartof Station", dist: "Frederiksberg", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://bartofstation.dk" },
  { venue: "Drop Inn", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://drop-inn.dk" },
  { venue: "H15 Scene", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "DJ / Club", url: "https://h15.dk" },
  { venue: "Blågårds Apotek", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://blaagaardsapotek.dk" },
  { venue: "Union", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Jazz", url: "https://union.kk.dk/kalender" },
  { venue: "Urban 13", dist: "Frederiksberg", crew: "Husets Frivillige Bookere", genre: "Rap / Hip-Hop", url: "https://urban13.dk" },
  { venue: "Nemoland", dist: "Christiania", crew: "Husets Frivillige Bookere", genre: "Reggae / Dub", url: "https://nemoland.dk" },
  { venue: "Huset-KBH / Stairway", dist: "Vanløse", crew: "Husets Frivillige Bookere", genre: "Metal", url: "https://huset.kk.dk/kalender" },
  { venue: "Hangaren", dist: "Refshaleøen", crew: "Husets Frivillige Bookere", genre: "DJ / Club", url: "https://hangaren.dk" },
  { venue: "Studenterhuset", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://studenterhuset.com" },
  { venue: "Den Grå Hal", dist: "Christiania", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://dengraahal.dk" },
  { venue: "Forbrændingen", dist: "Storkøbenhavn", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://forbraendingen.dk" },
  { venue: "Christianshavns Beboerhus", dist: "Christianshavn", crew: "Husets Frivillige Bookere", genre: "Eksperimentelt", url: "https://beboerhus.dk" },
  { venue: "Ungdomshuset (D61)", dist: "Nordvest", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://ungdomshuset.dk/kalender" },
  { venue: "BRØK", dist: "Nordvest", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://broek.kk.dk/kalender" }
];

const MONTHS = {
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

const BAD_TITLE = /^(READ MORE|LÆS MERE|MORE INFO|SE MERE|EKSTRA|EKSTRA KONCERT|EXTRA SHOW|KØB BILLET|KØB BILLETTER|BUY TICKETS?|TICKETS?|BILLETTER|UDSOLGT|SOLD OUT|AFLYST|CANCELLED|INFO|PROGRAM|KALENDER|CALENDAR|KONCERTER|CONCERTS|EVENTS?|202\d)[\s→»>]*$/i;

function decodeHtml(str) {
  return String(str || "")
    .replace(/&amp;/g, "&").replace(/&#038;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'").replace(/&#8211;/g, "-").replace(/&#8217;/g, "'")
    .replace(/&nbsp;/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function guessGenre(txt, fallback) {
  const t = txt.toLowerCase();
  if (/\b(jazz|bebop|free jazz|swing|kvartet|quartet|trio|big band)\b/.test(t)) return "Jazz";
  if (/\b(punk|hardcore|crust|d-beat|post-punk|emo|screamo|ska-punk|rot away|lifesick|eyes)\b/.test(t)) return "Punk";
  if (/\b(metal|doom|sludge|stoner|black metal|death metal|thrash|grind|metalcore|deathcore|heavy|power metal|melodeath|speed metal|groovemetal|pitchblack|wasted|baest|artillery|konvent|cabal|neckbreakker|hatesphere|ildisposed|livløs|slægt|afsky|orm|undergang|phrenelith|hyperdontia|bersærk)\b/.test(t)) return "Metal";
  if (/\b(hip-hop|hiphop|rap|trap|grime|boom bap)\b/.test(t)) return "Rap / Hip-Hop";
  if (/\b(dj|club|techno|house|rave|klub|dubstep|drum and bass|dnb|trance|electro)\b/.test(t)) return "DJ / Club";
  if (/\b(noise|ambient|avantgarde|eksperimentel|experimental|improv|drone|modular)\b/.test(t)) return "Eksperimentelt";
  if (/\b(reggae|dub|ska|dancehall|roots)\b/.test(t)) return "Reggae / Dub";
  if (/\b(pop|r&b|rnb|soul|funk|synthpop)\b/.test(t)) return "Pop / R&B";
  if (/\b(singer-songwriter|akustisk|acoustic|folk|vise|blues|americana|country)\b/.test(t)) return "Singer-songwriter";
  if (/\b(indie|shoegaze|alt-rock|dream pop|britpop)\b/.test(t)) return "Indie";
  if (/\b(alterlatino|latin|cumbia|salsa|afrobeat|world|balkan|flamenco|klezmer)\b/.test(t)) return "Andet";
  return fallback || "Rock";
}

function parsePrice(txt) {
  if (/gratis entr[eé]|free entry|fri entr[eé]|\bgratis\b|\bfree admission\b/i.test(txt)) return 0;
  const m = txt.match(/(?:entr[eé]|pris|price|billet|ticket|forsalg|dør|door)?\s*:?\s*(\d{2,3})\s*(?:,-|kr\.?|dkk)/i);
  if (m) {
    const val = Number(m[1]);
    if (val >= 0 && val <= 950) return val;
  }
  return undefined;
}
function parseDate(txt) {
  const now = new Date();
  const curY = now.getFullYear();
  const curM = now.getMonth() + 1;

  const iso = txt.match(/\b(202[6-9])-(\d{2})-(\d{2})\b/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;

  const dmy = txt.match(/\b(\d{1,2})[.\-\/](\d{1,2})[.\-\/](202[6-9])\b/);
  if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;

  const dmMonth = txt.match(/\b(\d{1,2})\.?\s*(januar|jan|februar|feb|marts|mar|april|apr|maj|may|juni|jun|juli|jul|august|aug|september|sept|sep|oktober|okt|oct|november|nov|december|dec)\.?\s*(202[6-9])?/i);
  if (dmMonth) {
    const day = dmMonth[1].padStart(2, "0");
    const mon = MONTHS[dmMonth[2].toLowerCase()];
    const yr = dmMonth[3] || (Number(mon) < curM - 1 ? String(curY + 1) : String(curY));
    return `${yr}-${mon}-${day}`;
  }

  const mdMonth = txt.match(/\b(january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(202[6-9])?/i);
  if (mdMonth) {
    const mon = MONTHS[mdMonth[1].toLowerCase()];
    const day = mdMonth[2].padStart(2, "0");
    const yr = mdMonth[3] || (Number(mon) < curM - 1 ? String(curY + 1) : String(curY));
    return `${yr}-${mon}-${day}`;
  }

  const dmNum = txt.match(/\b(\d{1,2})\s*\/\s*(\d{1,2})\b/);
  if (dmNum) {
    const d = Number(dmNum[1]), m = Number(dmNum[2]);
    if (d >= 1 && d <= 31 && m >= 1 && m <= 12) {
      const yr = m < curM - 1 ? String(curY + 1) : String(curY);
      return `${yr}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    }
  }
  return null;
}

function extractTitle(blockHtml) {
  const candidates = [];
  const hMatches = [...blockHtml.matchAll(/<(?:h1|h2|h3|h4)[^>]*>([\s\S]*?)<\/(?:h1|h2|h3|h4)>/gi)];
  for (const hm of hMatches) candidates.push(decodeHtml(hm[1]));
  const aMatches = [...blockHtml.matchAll(/<a[^>]*>([\s\S]*?)<\/a>/gi)];
  for (const am of aMatches) candidates.push(decodeHtml(am[1]));
  const strongMatches = [...blockHtml.matchAll(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi)];
  for (const sm of strongMatches) candidates.push(decodeHtml(sm[1]));

  for (const c of candidates) {
    const clean = c.replace(/^[\d.\-\/\s:|•★]+/, "").trim();
    if (clean.length >= 2 && clean.length <= 95 && !BAD_TITLE.test(clean) && !/^\d{1,2}[:.]\d{2}$/.test(clean)) {
      return clean.toUpperCase();
    }
  }
  return null;
}

async function fetchWithTimeout(url, ms = 4500) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; KBHUndergrundBot/2.0)" }
    });
    if (!res.ok) return "";
    return await res.text();
  } catch {
    return "";
  } finally {
    clearTimeout(id);
  }
}

function extractJsonLdEvents(html, src, today, maxDate) {
  const out = [];
  const scripts = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const s of scripts) {
    try {
      const parsed = JSON.parse(s[1].trim());
      const items = Array.isArray(parsed) ? parsed : (parsed["@graph"] ? parsed["@graph"] : [parsed]);
      for (const it of items) {
        if (!it || !/Event/i.test(String(it["@type"] || ""))) continue;
        const start = String(it.startDate || "");
        const date = start.slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today || date > maxDate) continue;
        const title = decodeHtml(it.name || "").toUpperCase();
        if (!title || BAD_TITLE.test(title)) continue;
        const fullTxt = `${title} ${decodeHtml(it.description || "")}`;
        if ((src.venue === "Lille VEGA" || src.venue === "Ideal Bar") && /store vega/i.test(fullTxt)) continue;
        if (src.venue === "Lille VEGA" && /ideal bar/i.test(fullTxt)) continue;
        if (src.venue === "Ideal Bar" && /lille vega/i.test(fullTxt)) continue;
        const timeM = start.match(/T(\d{2}:\d{2})/);
        const time = timeM ? timeM[1] : "20:00";
        let price = undefined;
        const offers = Array.isArray(it.offers) ? it.offers[0] : it.offers;
        if (offers && offers.price !== undefined && !Number.isNaN(Number(offers.price))) {
          price = Number(offers.price);
        }
        out.push({
          date, time, title, venue: src.venue, dist: src.dist,
          crew: src.crew, genre: guessGenre(fullTxt, src.genre),
          price, url: it.url || src.url, desc: "", descEn: ""
        });
      }
    } catch {}
  }
  return out;
}

async function scrapeSource(src) {
  const html = await fetchWithTimeout(src.url, 5000);
  if (!html) return [];

  const today = new Date().toISOString().slice(0, 10);
  const maxDate = new Date(Date.now() + 120 * 86400000).toISOString().slice(0, 10);
  const found = extractJsonLdEvents(html, src, today, maxDate);

  const blocks = html.split(/<(?:article|section|li|tr|div[^>]+(?:event|show|concert|program|item|card|row|entry|post|grid|list)|a[^>]+href=["'][^"']*(?:event|show|concert|program|arrangement|kalender)[^"']*["'])[^>]*>/i).slice(1, 140);

  for (const b of blocks) {
    if (b.length > 7500) continue;
    const dtAttr = b.match(/datetime=["'](202[6-9]-\d{2}-\d{2})/i);
    const plain = (dtAttr ? dtAttr[1] + " " : "") + decodeHtml(b);
    if (plain.length < 10) continue;

    if (src.venue === "Ungdomshuset (D61)" && /LEGESTUE|STYRKETRÆNING|MANDAGSMØDE|SPILCAFÉ|FOLKEKØKKEN/i.test(plain)) continue;
    if (src.venue === "BRØK" && /YOGA|KERAMIK|DREJEKURSUS|BABY|TUMLINGE|DUKKETEATER|LEGESTUE|BARSEL|OMVISNING|BILLEDVÆRKSTED|BRODERI|FARVEGRAFIK|QUIZ|BØRN|BARN|FAMILIE|RYTMIK|KREAVÆRKSTED|HØJTLÆSNING|EVENTYR|FASTELAVN|JULEKLIP/i.test(plain)) continue;

    const date = parseDate(plain);
    if (!date || date < today || date > maxDate) continue;

    const title = extractTitle(b);
    if (!title) continue;

    if ((src.venue === "Lille VEGA" || src.venue === "Ideal Bar") && /store vega/i.test(plain)) continue;
    if (src.venue === "Lille VEGA" && /ideal bar/i.test(plain)) continue;
    if (src.venue === "Ideal Bar" && /lille vega/i.test(plain)) continue;

    const cleanTimeTxt = plain.replace(/\b202[6-9]\b/g, "");
    const tm = cleanTimeTxt.match(/(?:kl\.?|doors?|døre(?:ne)?|start|show)?\s*\b([01]\d|2[0-3]):([0-5]\d)\b/i);
    const time = tm ? `${tm[1]}:${tm[2]}` : "20:00";

    const hrefM = b.match(/<a[^>]+href=["']([^"'#]+)["']/i);
    let eventUrl = src.url;
    if (hrefM) {
      try { eventUrl = new URL(hrefM[1], src.url).href; } catch {}
    }

    let price = parsePrice(plain);
    found.push({
      date, time, title, venue: src.venue, dist: src.dist,
      crew: src.crew, genre: guessGenre(plain, src.genre),
      price, url: eventUrl, desc: "", descEn: ""
    });
  }

  const needDetail = found.filter(e => e.price === undefined && e.url && e.url !== src.url).slice(0, 6);
  await Promise.all(needDetail.map(async ev => {
    const subHtml = await fetchWithTimeout(ev.url, 2600);
    if (subHtml) {
      const subPlain = decodeHtml(subHtml);
      const p = parsePrice(subPlain);
      if (p !== undefined) ev.price = p;
      ev.genre = guessGenre(`${ev.title} ${subPlain.slice(0, 1800)}`, ev.genre);
    }
  }));

  return found;
}

exports.handler = async () => {
  try {
    const sbUrl = process.env.SUPABASE_URL;
    const sbKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const headers = {
      apikey: sbKey,
      Authorization: `Bearer ${sbKey}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates"
    };

    const getRes = await fetch(`${sbUrl}/rest/v1/events?select=id,data`, { headers });
    const existingRows = getRes.ok ? await getRes.json() : [];
    const existing = (Array.isArray(existingRows) ? existingRows : []).map(r => r.data).filter(Boolean);

    const scrapedAll = [];
    for (let i = 0; i < SOURCES.length; i += 6) {
      const batch = SOURCES.slice(i, i + 6);
      const res = await Promise.all(batch.map(s => scrapeSource(s)));
      res.forEach(list => scrapedAll.push(...list));
    }

    const seenKey = new Set();
    const uniqueScraped = [];
    for (const ev of scrapedAll) {
      const normTitle = ev.title.replace(/[^A-Z0-9ÆØÅ]/g, "").slice(0, 14);
      const key = `${ev.venue}|${ev.date}|${normTitle}`;
      if (seenKey.has(key)) continue;
      seenKey.add(key);
      uniqueScraped.push(ev);
    }

    let added = 0;
    const toUpsert = [];
    for (const ev of uniqueScraped) {
      const norm = ev.title.replace(/[^A-Z0-9ÆØÅ]/g, "").slice(0, 12);
      const match = existing.find(x =>
        x.venue === ev.venue && x.date === ev.date &&
        x.title.toUpperCase().replace(/[^A-Z0-9ÆØÅ]/g, "").slice(0, 12) === norm
      );
      if (match) {
        match.genre = ev.genre;
        match.time = ev.time;
        if (ev.price !== undefined) match.price = ev.price;
        toUpsert.push({ id: match.id, data: match });
      } else {
        const slug = `${ev.venue}_${ev.date}_${norm}`;
        let h = 0;
        for (let c = 0; c < slug.length; c++) h = ((h << 5) - h + slug.charCodeAt(c)) | 0;
        const id = Math.abs(h) + 1000000;
        toUpsert.push({ id, data: { id, ...ev } });
        added++;
      }
    }
    const validIds = new Set(toUpsert.map(r => r.id));
    const staleBotIds = (existingRows || [])
      .filter(r => r.data && r.data.crew === "Husets Frivillige Bookere" && !r.data.featured && !validIds.has(r.id))
      .map(r => r.id);
    if (staleBotIds.length > 0 && uniqueScraped.length >= 15) {
      await fetch(`${sbUrl}/rest/v1/events?id=in.(${staleBotIds.join(",")})`, { method: "DELETE", headers });
    }
    if (toUpsert.length > 0) {
      const upRes = await fetch(`${sbUrl}/rest/v1/events`, {
        method: "POST",
        headers,
        body: JSON.stringify(toUpsert)
      });
      if (!upRes.ok) throw new Error(await upRes.text());
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true, scraped: uniqueScraped.length, added, updated: toUpsert.length - added })
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
