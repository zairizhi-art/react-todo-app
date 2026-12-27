import { useState } from "react";
import { getLabelColor } from "../../data/labels";

export default function Calendar({ todos, onSelectDate, onEditTodo }) {
  const [monthOffset, setMonthOffset] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const today = new Date();
  const displayDate = new Date(
    today.getFullYear(),
    today.getMonth() + monthOffset,
    1
  );
  const year = displayDate.getFullYear();
  const month = displayDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: lastDate }, (_, index) => index + 1),
  ];

  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const difference = e.changedTouches[0].clientX - touchStartX;
    if (difference < -50) {
      setMonthOffset(monthOffset + 1);
    }
    if (difference > 50) {
      setMonthOffset(monthOffset - 1);
    }
    setTouchStartX(null);
  };


  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="calendar-header">
        <button
          type="button"
          onClick={() => setMonthOffset(monthOffset - 1)}
          aria-label="先月"
        >
          ‹
        </button>

        <h2>{year}年{month + 1}月</h2>

        <button
          type="button"
          onClick={() => setMonthOffset(monthOffset + 1)}
          aria-label="翌月"
        >
          ›
        </button>
      </div>

      <div className="calendar-weekdays">
        {weekdays.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      <div className="calendar-grid">
        {days.map((day, index) => {
          const dateText = day
            ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
            : "";

          // 繰り返し機能
          const isTodoOnDate = (todo, dateText) => {
            if (!todo.dueDate || dateText < todo.dueDate) return false;
            if (!todo.repeat || todo.repeat === "none") {
              return todo.dueDate === dateText;
            }

            const start = new Date(`${todo.dueDate}T00:00:00`);
            const target = new Date(`${dateText}T00:00:00`);
            const diffDays = Math.round((target - start) / 86400000);

            if (todo.repeat === "daily") return true;
            if (todo.repeat === "weekly") return diffDays % 7 === 0;
            if (todo.repeat === "monthly") return start.getDate() === target.getDate();
            if (todo.repeat === "yearly") {
              return (
                start.getMonth() === target.getMonth() &&
                start.getDate() === target.getDate()
              );
            }

            return false;
          };

          const dayTodos = day
            ? todos.filter((todo) => isTodoOnDate(todo, dateText))
            : [];

          return (
            <button
              type="button"
              className="calendar-day"
              key={index}
              disabled={!day}
              onClick={() => onSelectDate(dateText)}
            >
              <span>{day}</span>
              {dayTodos.map((todo) => (
                <span
                  key={todo.id}
                  className="calendar-task"
                  style={{ backgroundColor: getLabelColor(todo.label) }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditTodo(todo);
                  }}
                >
                  {todo.text}
                </span>
              ))}
            </button>
          );
        })}
      </div>
    </section>
  );
}