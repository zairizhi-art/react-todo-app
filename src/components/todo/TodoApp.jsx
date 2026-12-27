import { useEffect, useState } from "react";
import TodoList from "./TodoList";
import Calendar from "../calendar/Calendar";
import TodoModal from "../TodoModal";

export default function TodoApp() {
    // 表示ページの切り替えの状態保存
    const [view, setView] = useState("tasks");

    // localStorageから取り出す（JSONデータから読み込み）
    const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    // Todo追加のモーダルの開閉
    const [isModalOpen, setIsModalOpen] = useState(false);

    // 日付の選択
    const [selectedDate, setSelectedDate] = useState("");

    // Todoの編集
    const [editingTodo, setEditingTodo] = useState(null);



    // localStorageへの保存（JSONデータの保存）
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    // Todoの追加（更新）/ 編集
    const handleSaveTodo = ({ text, dueDate, label, repeat }) => {
        if (editingTodo) {
            setTodos(
                todos.map((todo) =>
                    todo.id === editingTodo.id
                        ? { ...todo, text, dueDate, label, repeat }
                        : todo
                )
            );
            setEditingTodo(null);
            return;
        }

        const newTodo = {
            id: Date.now(),
            text,
            dueDate,
            label,
            repeat,
            status: "todo",
        };
        setTodos([...todos, newTodo]);
    };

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
            {view === "tasks" ? (
                <>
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
                        onEdit={(todo) => {
                            setEditingTodo(todo);
                            setIsModalOpen(true);
                        }}
                    />

                </>
            ) : (
                <Calendar
                    todos={todos}
                    onSelectDate={(date) => {
                        setSelectedDate(date);
                        setEditingTodo(null);
                        setIsModalOpen(true);
                    }}
                    onEditTodo={(todo) => {
                        setEditingTodo(todo);
                        setIsModalOpen(true);
                    }}
                />
            )}
            {isModalOpen && (
                <TodoModal
                    initialDate={selectedDate}
                    editingTodo={editingTodo}
                    onAddTodo={handleSaveTodo}
                    onClose={() => {
                        setIsModalOpen(false);
                        setEditingTodo(null);
                    }}
                />
            )}

            <nav className="bottom-nav">
                <button
                    type="button"
                    className="todo-add-btn"
                    onClick={() => {
                        setSelectedDate("");
                        setEditingTodo(null);
                        setIsModalOpen(true);
                    }}
                >
                    +
                </button>
                <button
                    type="button"
                    className={view === "tasks" ? "is-active" : ""}
                    onClick={() => setView("tasks")}
                >
                    タスク
                </button>

                <button
                    type="button"
                    className={view === "calendar" ? "is-active" : ""}
                    onClick={() => setView("calendar")}>
                    カレンダー
                </button>
            </nav>

        </div>

    )
}