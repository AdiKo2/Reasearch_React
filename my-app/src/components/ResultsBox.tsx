import { Dispatch, SetStateAction } from "react";

interface ResultsBoxProps {
  text: string;
  setText: Dispatch<SetStateAction<string>>
}

function ResetButton(props: ResultsBoxProps) {
    if (props.text.length === 0) {
        return null;
    }
    return <button onClick={() => props.setText("")}>Reset</button>;
}


function ResultsBox(props: ResultsBoxProps) {
  return (
    <div>
        <ResetButton text={props.text} setText={props.setText} />
        {props.text}
    </div>
    );
}

export { ResultsBox };