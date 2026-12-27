import TodoItem from "./TodoItem";

export default function TodoList({ todos, onDelete, onStatusChange, onEdit }) {
    return (
        <ul className="todo-list-container">
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                    onEdit={onEdit}
                />
            ))}
        </ul>
    )
}