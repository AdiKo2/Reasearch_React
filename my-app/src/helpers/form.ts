import { format, compareAsc } from "date-fns";

format(new Date(2014, 1, 11), "MM/dd/yyyy");
//=> '02/11/2014'

function quartersStartOfYear(year: number): Date[] {
    return [
        new Date(year, 1, 1),
        new Date(year, 1, 4),
        new Date(year, 1, 7),    
        new Date(year, 1, 10),
    ]
}


function toArray<T>(v: undefined | T | T[]): T[] {
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}


function getTheQuarter(date: Date): number {
    const quarters = quartersStartOfYear(date.getFullYear());
    for (var i = 0; i < quarters.length - 1; i++) {
        const currentQuarter = quarters[i];
        const nextQuarter = quarters[i + 1];
        if (currentQuarter && nextQuarter) {
            if (compareAsc(date, currentQuarter) === 1 && compareAsc(date, nextQuarter) === -1) {
                return i + 1;
            }
        }
    }
    return 0;
}

export interface SearchFormInput {
    id: string;
    companyName: string;
    language: "ENG" | "HEB";
    website: "MAGNA" | "MAYA";
    immidiate: boolean;
    category: string;
    keyWord: string;
    years: number[];
    quarters: number[];
    reportType: "annual" | "quarterly";
}

export type SearchFormInputRaw = {
    companyName?: string;
    language?: string;
    website?: string;
    immidiate: boolean;
    category: string;
    keyWord: string;
    years: number[];
    quarters: number[];
    reportType?: string;
};

export class SearchFormInputModel implements SearchFormInput {
  constructor(
    public id : string,
    public companyName: string,
    public language: "ENG" | "HEB",
    public website: "MAGNA" | "MAYA",
    public immidiate: boolean,
    public category: string,
    public keyWord: string,
    public years: number[],
    public quarters: number[],
    public reportType: "annual" | "quarterly"
  ) {}

  static fromForm(body: SearchFormInputRaw): SearchFormInput {
    const id = crypto.randomUUID();
    const compayName = (body.companyName ?? '').trim();
    const language = (body.language ?? 'ENG').trim() as "ENG" | "HEB";
    const website = (body.website ?? 'MAGNA').trim() as "MAGNA" | "MAYA";
    const keyWord = (body.keyWord ?? '').trim();
    var category = (body.category ?? '').trim();
    if (category === undefined || category === null || category.length === 0) {
        category = "financialReport";
    }
    var immidiate = false;   
    if (category.includes("immidiate".toLowerCase())) {
         immidiate = true   
    }
    var year = toArray(body.years) ;
    if (year === undefined || null || year.length === 0) {
        year = [1, 2, 3, 4];
    }
    for (let i = 0; i < year.length; i++) {
        year[i] = Number(year[i]);
    }

    var quarter = toArray(body.quarters) ;
    if (quarter === undefined || null || quarter.length === 0) {
        quarter = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
    }
    for (let i = 0; i < quarter.length; i++) {
        quarter[i] = Number(quarter[i]);
    }
    console.log("quarters length is:  ", quarter.length);
    const reportType = (body.reportType ?? 'quarterly').trim() as "annual" | "quarterly";

    return new SearchFormInputModel(id, compayName, language, website, immidiate, category, keyWord, year, quarter, reportType);
  }
}

export {};