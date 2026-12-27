import TodoForm from "./todo/TodoForm";

export default function TodoModal({
    initialDate,
    editingTodo,
    onAddTodo,
    onClose,
}) {
    const handleAddTodo = (todo) => {
        onAddTodo(todo);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>{editingTodo ? "タスクを編集" : "タスクを追加"}</h2>
                <TodoForm
                    initialDate={initialDate}
                    initialTodo={editingTodo}
                    onAddTodo={handleAddTodo}
                />
                <div className="modal-close-btn-container">
                    <button
                        type="button"
                        onClick={onClose}
                    >
                        閉じる
                    </button>
                </div>
            </div>
        </div>
    );
}