import TodoItem from "./TodoItem";

export default function TodoList({todos, onDelete, onStatusChange}) {
    return (
        <ul>
            {todos.map(todo => (
                <TodoItem 
                key={todo.id} 
                todo={todo} 
                onDelete={onDelete}
                onStatusChange={onStatusChange}
                 />
            ))}
        </ul>
    )
}