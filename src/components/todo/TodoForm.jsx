import { useState } from "react";
import { labels } from "../../data/labels";

export default function TodoForm({ initialDate, initialTodo, onAddTodo }) {
    const [dueDate, setDueDate] = useState(initialTodo?.dueDate || initialDate || "");
    const [text, setText] = useState(initialTodo?.text || "");
    const [label, setLabel] = useState(initialTodo?.label || "none");
    const [repeat, setRepeat] = useState(initialTodo?.repeat || "none");


    const handleSubmit = e => {
        e.preventDefault();
        if (text.trim() === '') return;


        onAddTodo({ text, dueDate, label, repeat });
        setText('');
        setDueDate("");
        setLabel("none");
        setRepeat("none");
    }

    return (
        <>

            <form
                onSubmit={handleSubmit}
                className="todo-form"
            >

                <div className="form-input-container">
                    <input
                        type="text"
                        className="form-task"
                        value={text}
                        onChange={e => setText(e.target.value)}
                        placeholder="タスクを入力"
                    />
                    <input
                        type="date"
                        className="form-date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />
                </div>
                <div className="form-select-container">
                    <div className="label-options">
                        {labels.map((item) => (
                            <button
                                key={item.value}
                                type="button"
                                className={label === item.value ? "label-pill is-selected" : "label-pill"}
                                style={{ backgroundColor: item.color }}
                                onClick={() => setLabel(item.value)}
                            >
                                {item.text}
                            </button>
                        ))}
                    </div>

                    <select
                        value={repeat}
                        className="form-repeat"
                        onChange={(e) => setRepeat(e.target.value)}
                    >
                        <option value="none">繰り返しなし</option>
                        <option value="daily">毎日</option>
                        <option value="weekly">毎週</option>
                        <option value="monthly">毎月</option>
                        <option value="yearly">毎年</option>
                    </select>
                </div>
                <div className="saved-btn-container">
                    <button type="submit" className="saved-btn">
                        {initialTodo ? "更新" : "保存"}
                    </button>
                </div>
            </form >
        </>
    )
}