export default function Calendar({ todos }) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: lastDate }, (_, index) => index + 1),
  ];

  return (
    <section>
      <h2>{year}年{month + 1}月</h2>

      <div className="calendar-grid">
        {days.map((day, index) => {
          const dateText = day
            ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
            : "";

          const dayTodos = todos.filter(
            (todo) => todo.dueDate === dateText
          );

          return (
            <div className="calendar-day" key={index}>
              <span>{day}</span>
              {dayTodos.map((todo) => (
                <p key={todo.id}>{todo.text}</p>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}