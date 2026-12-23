exports.handler = async function () {
  const SOURCES = [
    { venue: "Loppen", dist: "Christiania", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://loppen.dk" },
    { venue: "Stengade", dist: "Nørrebro", crew: "Husets Frivillige Bookere", genre: "Punk", url: "https://stengade.dk" },
    { venue: "ALICE", dist: "Nørrebro", crew: "Klang & Beton", genre: "Eksperimentelt", url: "https://alicecph.com" },
    { venue: "Huset-KBH / Stairway", dist: "Vanløse", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://kk.dk" },
    { venue: "Forbrændingen", dist: "Storkøbenhavn", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://forbraendingen.dk" },
    { venue: "Christianshavns Beboerhus", dist: "Christianshavn", genre: "Eksperimentelt", url: "https://beboerhus.dk/program" },
    { venue: "Studenterhuset", dist: "København K", crew: "Husets Frivillige Bookere", genre: "Singer-songwriter", url: "https://studenterhuset.com" },
    { venue: "Lille VEGA", dist: "Vesterbro", crew: "Husets Frivillige Bookere", genre: "Rock", url: "https://vega.dk" }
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
    m = txt.match(/(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/);
    if (m) {
      const y = m[3].length === 2 ? "20" + m[3] : m[3];
      return y + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0");
    }
    m = txt.toLowerCase().match(/(\d{1,2})\.?\s*(januar|februar|marts|april|maj|juni|juli|august|september|oktober|november|december|january|february|march|june|july|october|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|okt|oct|nov|dec)\b/);
    if (m) {
      const mo = months[m[2]];
      const moNum = parseInt(mo, 10);
      const y = moNum < curM - 1 ? curY + 1 : curY;
      return y + "-" + mo + "-" + m[1].padStart(2, "0");
    }
    return null;
  }

  const found = [];
  const today = new Date().toISOString().slice(0, 10);
const maxDate = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10);

  await Promise.all(SOURCES.map(async (src) => {
    try {
      const res = await fetch(src.url, { headers: { "User-Agent": "Mozilla/5.0 KBHUndergrundBot/1.0" } });
      if (!res.ok) return;
      const html = await res.text();

      // 1. Læs strukturerede event-data (JSON-LD) hvis siden bruger det
      const ldMatches = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
      for (const block of ldMatches) {
        try {
          const raw = block.replace(/<[^>]+>/g, "").trim();
          const data = JSON.parse(raw);
          const items = Array.isArray(data) ? data : (data["@graph"] || [data]);
          for (const it of items) {
            if (it && (it["@type"] === "MusicEvent" || it["@type"] === "Event") && it.name && it.startDate) {
              const d = String(it.startDate).slice(0, 10);
              const t = String(it.startDate).includes("T") ? String(it.startDate).slice(11, 16) : "20:00";
              if (d >= today && d <= maxDate) {
                found.push({
                  id: "auto_" + Buffer.from(src.venue + d + it.name).toString("base64").slice(0, 14),
                  date: d,
                  time: t || "20:00",
                  title: String(it.name).replace(/\s+/g, " ").trim().toUpperCase(),
                  venue: src.venue,
                  dist: src.dist,
                  crew: src.crew,
                  genre: src.genre,
                  price: it.offers && it.offers.price !== undefined ? Number(it.offers.price) || 0 : 0,
                  feat: false,
                  url: it.url || src.url,
                  desc: "Hentet automatisk fra " + src.venue + "s koncertkalender.",
                  descEn: "Automatically fetched from " + src.venue + "'s concert calendar."
                });
              }
            }
          }
        } catch (e) {}
      }

      // 2. Læs almindelige kalender-overskrifter & links som backup
      const blocks = html.match(/<(article|li|div)[^>]*class=["'][^"']*(event|concert|program|kalender|gig|show)[^"']*["'][^>]*>[\s\S]{30,1200}?<\/\1>/gi) || [];
      for (const b of blocks.slice(0, 25)) {
        const clean = b.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        const d = parseDate(clean);
        if (!d || d < today || d > maxDate) continue;
       const hMatch = b.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i);
     let title = hMatch ? hMatch[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() : "";
     if (!title || title.length < 2 || title.length > 90) continue;
     let link = src.url;
     const allLinks = [...b.matchAll(/<a[^>]*href=["']([^"'#]+)["'][^>]*>/gi)].map(x => x[1]);
     const deepLink = allLinks.find(u => /\/(event|events|concert|koncert|arrangement|program)\/[^/]+/i.test(u)) || allLinks.find(u => u.length > 12 && !/\/(kalender|program|events|koncerter)\/?$/i.test(u));
     if (deepLink) {
       link = deepLink.startsWith("http") ? deepLink : new URL(deepLink, src.url).href;
     }
        found.push({
          id: "auto_" + Buffer.from(src.venue + d + title).toString("base64").slice(0, 14),
          date: d,
          time: "20:00",
          title: title.toUpperCase(),
          venue: src.venue,
          dist: src.dist,
          crew: src.crew,
          genre: src.genre,
          price: 0,
          feat: false,
          url: link,
          desc: "Hentet automatisk fra " + src.venue + "s program.",
          descEn: "Automatically fetched from " + src.venue + "'s program."
        });
      }
    } catch (err) {}
  }));

  // Fjern dubletter
  const unique = [];
  const seen = new Set();
  for (const ev of found) {
    const key = ev.venue + "_" + ev.date + "_" + ev.title.slice(0, 18);
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(ev);
    }
  }

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=21600"
    },
    body: JSON.stringify(unique)
  };
};
