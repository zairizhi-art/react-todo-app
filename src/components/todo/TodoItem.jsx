import { getLabelColor } from "../../data/labels";

export default function TodoItem({ todo, onDelete, onStatusChange, onEdit }) {
    const statusLabel = {
        todo: "未着手",
        doing: "進行中",
        done: "完了",
    };
    const labelText = {
        work: "仕事",
        private: "プライベート",
        study: "勉強",
    };

    const repeatText = {
        daily: "毎日",
        weekly: "毎週",
        monthly: "毎月",
        yearly: "毎年",
    };

    return (
        <li className="todo-item">
            <select
                value={todo.status}
                onChange={(e) => onStatusChange(todo.id, e.target.value)}
            >
                <option value="todo">未着手</option>
                <option value="doing">進行中</option>
                <option value="done">完了</option>
            </select>
            <button
                type="button"
                className="todo-item-content"
                style={{ backgroundColor: getLabelColor(todo.label) }}
                onClick={() => onEdit(todo)}
            >
                <span className="item-inner">
                    {todo.text}
                    {repeatText[todo.repeat] && <span>{repeatText[todo.repeat]}</span>}
                </span>
            </button>



            <button
                onClick={() => onDelete(todo.id)}
                className="todo-delete-btn"
            >
                削除
            </button>
        </li>
    )
}