import { useEffect, useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import Calendar from "../calendar/Calendar";

export default function TodoApp() {
    const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    // localStorageへの保村（JSONデータの保存）
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    // Todo追加
    const handleAddTodo = ({ text, dueDate }) => {
        const newTodo = {
            id: Date.now(),
            text,
            dueDate,
            status: "todo",
        };
        setTodos([...todos, newTodo]);
    }

    // Todoの削除
    const handelDeleteTodo = id => {
        setTodos(todos.filter(todo => todo.id !== id));
    }
    // 完了済みTodoの削除
    const handleDeleteCompleted = () => {
        setTodos(todos.filter((todo) => todo.status !== "done"));
    };

    // 状態の切り替え
    const handleStatusChange = (id, status) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, status } : todo
            )
        );
    };

    return (
        <div>
            <TodoForm onAddTodo={handleAddTodo} />
            <button
                type="button"
                onClick={handleDeleteCompleted}
            >
                完了済みを削除
            </button>
            <TodoList
                todos={todos}
                onDelete={handelDeleteTodo}
                onStatusChange={handleStatusChange}
            />
            <Calendar todos={todos}/>
        </div>
        
    )
}