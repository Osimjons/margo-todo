import { Stack, Typography } from "@mui/material";
import { days, today } from "../../utils/utils";

export const CalendarDays = () => {
  const now = new Date();

  const getWeekday = (day: number) =>
    new Date(now.getFullYear(), now.getMonth(), day).toLocaleString("ru-RU", {
      weekday: "short",
    });

  return (
    <div className="habit-days">
      <div className="habit-title-space" />
      {days.map((day) => (
        <Stack key={day}>
          <Typography
            variant="caption"
            color={day === today ? "var(--accent)" : "#999"}
            sx={{ textAlign: "center", lineHeight: 1.2 }}
          >
            {getWeekday(day)}
          </Typography>
          <span className={`day-number ${day === today ? "today" : ""}`}>
            {day}
          </span>
        </Stack>
      ))}
    </div>
  );
};
