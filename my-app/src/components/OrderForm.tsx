import { Dispatch, FormEvent, SetStateAction, useState } from "react";
import { magnaFinencialReports, setPage } from "../services/FinancialReports";
import { SearchFormInput, SearchFormInputModel } from "../helpers/form";

type Props = {
  setText : Dispatch<SetStateAction<string>>;
  handleAddFormInput: (newInput: SearchFormInput) => void
};

export function OrderForm({ setText, handleAddFormInput }: Props) {
  const [companyName, setCompanyName] = useState("");
  const [lang, setLang] = useState("");
  const [webSite, setWebsite] = useState("");
  const [category, setCategory] = useState("");
  const [immidiate, setImmidiate] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [years, setYears] = useState<number[]>([]);
  const [quarters, setQuarters] = useState<number[]>([]);

  const  handleSubmit = async(e: FormEvent) => {
    e.preventDefault();
    setText(`Company Name: ${companyName}, Language: ${lang}, Web Site: ${webSite}, Category: ${category}, Key Word: ${keyword}`);
    console.log("years selected: ", years);
    console.log("quarters selected: ", quarters);
    var formInput = new SearchFormInputModel(
        crypto.randomUUID(),
        companyName,
        lang as "ENG" | "HEB",
        webSite as "MAGNA" | "MAYA",
        immidiate,
        category,
        keyword,
        years,
        quarters,  
        "quarterly"
    )
    handleAddFormInput(formInput);
}
  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8 }}>
      <label>
        Company Name
        <input value={companyName} onChange={e => setCompanyName(e.target.value)} />
      </label>

      <label>
        Language <br />
        <input type="radio" name="lang" value="HEB" onChange={(e) => setLang(e.target.value)}/> HEB <br />
        <input type="radio" name="lang" value="ENG" onChange={(e) => setLang(e.target.value)}/> ENG <br />
      </label>


      <label>
        Web Site <br />
        <input type="radio" name="website" value="magna" onChange={(e) => setWebsite(e.target.value)}/> magna <br />
        <input type="radio" name="website" value="maya" onChange={(e) => setWebsite(e.target.value)}/> maya <br />
      </label>  

      <label>
        File Category <br />
        <input type="radio" name="category" value="financial_report" onChange={(e) => setCategory(e.target.value)}/> financial <br />
        <input type="radio" name="category" value="immidiate_report" onChange={(e) => setCategory(e.target.value)}/> immidiate report <br />
      </label>  

      <label>
        key word
        <input value={keyword} onChange={e => setKeyword(e.target.value)} />
      </label>

      <fieldset onChange={(e) => {
        const target = e.target as HTMLInputElement;
        const value = parseInt(target.value);
        console.log("value is: ", value);
        if (target.checked) {
            if(!years.some(year => year === value)) {
                setYears(prev => [...prev, value]);
                console.log("years are: ", years);
            }
        } else {
            const index = years.findIndex(year => year === value);
            if(index != -1) {
                setYears(prev => prev.filter(year => year !== value));
                console.log("years are: ", years);
            }
        }
        }}>

      <legend>Years</legend>
        <input type="checkbox" id="y2017" name="year" value="2017" /><label htmlFor="y2017">2017</label><br/>
        <input type="checkbox" id="y2018" name="year" value="2018" /><label htmlFor="y2018">2018</label><br/>
        <input type="checkbox" id="y2019" name="year" value="2019" /><label htmlFor="y2019">2019</label><br/>
        <input type="checkbox" id="y2020" name="year" value="2020" /><label htmlFor="y2020">2020</label><br/>
        <input type="checkbox" id="y2021" name="year" value="2021" /><label htmlFor="y2021">2021</label><br/>
        <input type="checkbox" id="y2022" name="year" value="2022" /><label htmlFor="y2022">2022</label><br/>
        <input type="checkbox" id="y2023" name="year" value="2023" /><label htmlFor="y2023">2023</label><br/>
        <input type="checkbox" id="y2024" name="year" value="2024" /><label htmlFor="y2024">2024</label><br/>
      </fieldset>

      <fieldset onChange={(e) => {
        const target = e.target as HTMLInputElement;
        const value = parseInt(target.value);
        console.log("value is: ", value);
        if (target.checked) {
            if(!quarters.some(quarter => quarter === value)) {
                setQuarters(prev => [...prev, value]);
                console.log("quarters are: ", years);
            }
        } else {
            const index = quarters.findIndex(quarter => quarter === value);
            if(index != -1) {
                setYears(prev => prev.filter(quarter => quarter !== value));
                console.log("quarters are: ", quarters);
            }
        }
        }}>
      <legend>Quarters</legend>
        <input type="checkbox" id="q1" name="quarter" value="1" /><label htmlFor="y2017">Quarter 1</label><br/>
        <input type="checkbox" id="q2" name="quarter" value="2" /><label htmlFor="y2018">Quarter 2</label><br/>
        <input type="checkbox" id="q3" name="quarter" value="3" /><label htmlFor="y2019">Quarter 3</label><br/>
        <input type="checkbox" id="q4" name="quarter" value="4" /><label htmlFor="y2020">Quarter 4</label><br/>
      </fieldset>

      <button type="submit">Add choice</button>
    </form>
  );
}
