import { Dispatch, SetStateAction } from "react";
import { SearchFormInput } from "../helpers/form";

type Props = {
  setText : Dispatch<SetStateAction<string>>;
  handleAddFormInput: (newInput: SearchFormInput) => void
  results: SearchFormInput[];
};


function ResultsTable ({ setText, handleAddFormInput, results }: Props) {
    return (
        <div style={{padding: '10px', border: '1px solid black', marginTop: '20px'}}>
           <h2> Results Table </h2>
            <table border={1} cellPadding={8} style={{ borderCollapse: "collapse" }}>
                <thead style={{ background: "#f0f0f0" }}>
                  <tr>
                    <th>Company Name</th>
                    <th>Year</th>
                    <th>Quarter</th>
                    <th>Date</th>
                    <th>Document type</th>
                    <th>Title</th>
                    <th>URL</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result) => (
                    <tr key={result.id}>
                        <td>{result.companyName}</td>   
                        <td>{result.years}</td>
                        <td>{result.quarters}</td>
                        <td>18/10/2025</td>
                        <td>{result.category}</td>
                        <td>title</td>
                        <td>fake url</td>
                    </tr>
                  ))}    
                </tbody>
            </table>
        </div>
    );
}


export {ResultsTable}