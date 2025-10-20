import puppeteer, { Page } from "puppeteer";
import { SearchFormInput } from "../helpers/form";
import { getStartAndEndDate } from "../helpers/dates";
import { buildMagnaRequest } from "../helpers/magna";
import { extractSubtitlesAndDatesFromHTML, renderAndGetHTML } from "../helpers/websites"

async function setPage() : Promise<Page> {
    let browser;
    try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();

    // Optional: set a realistic UA and viewport
    await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123 Safari/537.36");
    await page.setViewport({ width: 1366, height: 900 });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("Error launching Puppeteer:", msg);
      throw err;
    }
    if (browser) {
        return browser.newPage();
    } else {
        throw new Error("Could not launch browser");
    }  
}

async function magnaFinencialReports (companyName: string, language: string, keyWord: string, years: number[], quarter : number[]) : Promise<string> {
    var page = setPage();
    var url: string;
    var result: string = "";
    for (const y of years) { 
        for (const q of quarter) {
            console.log(`Year: ${y}, Quarter: ${q}`);
            url = buildMagnaRequest(companyName, language, y, q , true, "financialReport").toString();
            console.log("URL is: ", url.toString());

            try {
                const html = await renderAndGetHTML(url);
               // return html;
                const pairs = extractSubtitlesAndDatesFromHTML(html);
                if (pairs.length === 0) {
                    console.log("No subtitles/dates found.");
                    process.exit(0);
                }
                for (const { subtitle, date, link } of pairs) {
                    console.log(`${subtitle} — ${date}`);
                    result = result + "\n Year: " + y + ", Quarter: " + q + `${subtitle} — ${date}` + "<br/>" + `${link}` + "<br/><br/>";
                }
            } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("Error:", msg);
    process.exit(2);
  }


        //     await page.goto(url.toString(), { waitUntil: "networkidle2", timeout: 60_000 });
        //     await page.waitForSelector('.ng-star-inserted', {timeout: 50_000}).then(() => (
        //         console.log("Selector found!")
        //     )).catch(() => console.log("Selector not found within timeout")
        //     );
        //     htmlResult = await page.$eval(".ng-star-inserted", el => el.outerHTML);
        //     heb_FinencialElement(htmlResult);
        //    // htmlResult = await page.content();
        //     var reports = await page.$$('.ng-star-inserted');

        //    console.log("Number of reports found: ", reports.length);
        //    // result = result + "\n Year: " + y + ", Quarter: " + q + "<br/>";
        }
    }
    console.log("Final Result is: ", result);
    return result;
}

export { magnaFinencialReports, setPage };