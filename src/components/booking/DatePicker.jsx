import { formatDate, formatWeekday, formatDayMonth } from "../../utils";

export default function DatePicker({ dates, selectedDate, onSelect }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
        gap: "1rem",
      }}
    >
      {dates.map((date, i) => {
        const isSel = formatDate(date) === formatDate(selectedDate);
        return (
          <div
            key={i}
            onClick={() => onSelect(date)}
            style={{
              background:   isSel ? "var(--primary)"       : "var(--card)",
              border:       `2px solid ${isSel ? "var(--primary)" : "var(--border)"}`,
              borderRadius: "var(--radius)",
              padding:      "1rem",
              textAlign:    "center",
              cursor:       "pointer",
              color:        isSel ? "white" : "inherit",
              transition:   "all 0.2s",
              transform:    isSel ? "translateY(-2px)" : "none",
              boxShadow:    isSel ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
            }}
          >
            <div style={{ fontSize: "1.25rem", fontWeight: 700 }}>{formatWeekday(date)}</div>
            <div style={{ fontSize: "0.875rem", opacity: 0.85 }}>{formatDayMonth(date)}</div>
          </div>
        );
      })}
    </div>
  );
}
