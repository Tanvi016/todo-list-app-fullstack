import {useState} from "react";

export default function TodoInput({ AddTask }) {
    const[input,setInput] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (!input.trim() === "") return;
        AddTask(input);
        setInput("");
    }
    return (
        <form className="input-group" onSubmit={handleSubmit}>
            <input
                id="task-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Add a new task..."
            />
            <button id="submit-button" type="submit">+</button>
        </form>
    );

}