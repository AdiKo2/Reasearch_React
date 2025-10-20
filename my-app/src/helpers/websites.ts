import * as cheerio from "cheerio";
import { CheerioAPI } from "cheerio";
import type { Element as CheerioElement, AnyNode } from "domhandler";
import puppeteer from "puppeteer";

const DATE_RE = /\b\d{2}\/\d{2}\/\d{4}\b/;


/**
 * Extracts the inner HTML of an element by its ID.
 *
 * @param html - The full HTML string.
 * @param id - The ID of the element to extract.
 * @returns The inner HTML as a string, or null if not found.
 */
function getContentById(html: string, id: string): string | null {
  const $ = cheerio.load(html); // parse HTML
  const element = $(`#${id}`);  // find element by ID

  if (element.length === 0) return null; // not found

  // Return the element's inner HTML (not including the tag itself)
  return element.html()?.trim() || null;
}

function extractByClass(html: string, className: string): string[] {
  const $ = cheerio.load(html);
  const elements = $(`.${className}`);
  if (!elements.length) return [];

  return elements.map((_, el) => $(el).html()?.trim() || "").get();
}

function cleanText(s = "") {
  return s.replace(/\s+/g, " ").trim();
}


interface htmlMessage {
    quarter: number;
    year: number;
    title: string;
    url: string;
}

function nearestContainer($: CheerioAPI, el: CheerioElement): CheerioElement | null {
  let cur: CheerioElement | null = el;

  // climb up to a reasonable “box” container
  for (let i = 0; i < 6 && cur && cur.name !== "body"; i++) {
    const klass = (cur.attribs?.class ?? "").toLowerCase();
    if (
      cur.name === "article" ||
      cur.name === "li" ||
      /(card|result|box|row|item|entry|panel|record|list-group|well)/i.test(klass)
    ) {
      return cur;
    }
    cur = (cur.parent as CheerioElement | null) ?? null;
  }

  // fallback: climb a few more levels
  cur = el;
  for (let i = 0; i < 4 && cur && cur.name !== "body"; i++) {
    cur = (cur.parent as CheerioElement | null) ?? null;
  }
  return cur ?? el;
}

type DateCandidate = { el: CheerioElement; dateStr: string };

function findDateElements($: CheerioAPI): DateCandidate[] {
  const candidates: DateCandidate[] = [];
  $("body *").each((_, node: AnyNode) => {
    const el = node as CheerioElement;
    const $el = $(el);
    const txt = cleanText($el.text());
    if (!DATE_RE.test(txt)) return;

    // prefer innermost nodes that contain the date
    const childHasDate = $el
      .children()
      .toArray()
      .some((c) => DATE_RE.test(cleanText($(c as CheerioElement).text())));
    if (childHasDate) return;

    const m = txt.match(DATE_RE);
    if (m) candidates.push({ el, dateStr: m[0] });
  });
  return candidates;
}


function findLastLinkBeforeDate(
  $: CheerioAPI,
  container: CheerioElement,
  dateEl: CheerioElement
): CheerioElement | null {
  let lastLink: CheerioElement | null = null;
  const nodes = $(container).find("*").toArray() as CheerioElement[];
  for (const node of nodes) {
    if (node === dateEl) break;
    if (node.name === "a") lastLink = node;
  }
  return lastLink;
}

function extractSubtitlesAndDatesFromHTML(
  html: string
): Array<{ subtitle: string; date: string; link: string }> {
  const $ = cheerio.load(html);
  const pairs: Array<{ subtitle: string; date: string; link: string }> = [];

  const dateNodes = findDateElements($);
  for (const { el: dateEl, dateStr } of dateNodes) {
    const container = nearestContainer($, dateEl);
    if (!container) continue;

    const link = findLastLinkBeforeDate($, container, dateEl);
    if (!link) continue;

    const subtitle = cleanText($(link).text());
    const href = $(link).attr("href")?.trim() || "";

    // Resolve relative URLs
    const fullLink = href.startsWith("http")
      ? href
      : new URL(href, "https://www.magna.isa.gov.il/").href;

    if (!subtitle) continue;

    pairs.push({ subtitle, date: dateStr, link: fullLink });
  }

  const seen = new Set<string>();
  return pairs.filter((p) => {
    const key = `${p.subtitle}|||${p.date}|||${p.link}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function renderAndGetHTML(url: string): Promise<string> {
  const browser = await puppeteer.launch({
   // headless: "new",
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setUserAgent(
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"
  );
  await page.setExtraHTTPHeaders({ "Accept-Language": "he-IL,he;q=0.9,en-US;q=0.8" });
  await page.goto(url, { waitUntil: "networkidle2", timeout: 120_000 });
  await page.waitForSelector('.ng-star-inserted', {timeout: 50_000})
  const html = await page.content();
  await browser.close();
  return html;
}

export type { htmlMessage };
export { getContentById, extractByClass, cleanText, renderAndGetHTML, extractSubtitlesAndDatesFromHTML};
export {};
