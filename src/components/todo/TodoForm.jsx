import { useState } from "react";

export default function TodoForm({ onAddTodo }) {
    const [text, setText] = useState('');
    const [dueDate, setDueDate] = useState("");

    const handleSubmit = e => {
        e.preventDefault();
        if (text.trim() === '') return;

        onAddTodo({ text, dueDate });
        setText('');
        setDueDate("");
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="todo-form"
        >
            <input
                type="text"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="タスクを入力"
            />
            <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
            />
            <button
                type="submit"
                className="todo-add-btn"
            >
                追加
            </button>
        </form>
    )
}