export default function TodoItem({ todo, onDelete, onStatusChange }) {
    const statusLabel = {
        todo: "未着手",
        doing: "進行中",
        done: "完了",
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
            <span className="todo-item-text">{todo.text}</span>
            {/* <span>{todo.dueDate || "期限なし"}</span> */}


            <button
                onClick={() => onDelete(todo.id)}
                className="todo-delete-btn"
            >
                削除
            </button>
        </li>
    )
}