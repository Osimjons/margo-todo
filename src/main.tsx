import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App.tsx";

const LAST_ACTIVE_DATE_KEY = "margo-todo:last-active-date";

const getLocalDateKey = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const reloadOnDateChange = () => {
  if (document.visibilityState !== "visible") return;

  const currentDate = getLocalDateKey();
  const lastActiveDate = sessionStorage.getItem(LAST_ACTIVE_DATE_KEY);

  if (lastActiveDate === null) {
    sessionStorage.setItem(LAST_ACTIVE_DATE_KEY, currentDate);
    return;
  }

  if (lastActiveDate !== currentDate) {
    sessionStorage.setItem(LAST_ACTIVE_DATE_KEY, currentDate);
    window.location.reload();
  }
};

reloadOnDateChange();
document.addEventListener("visibilitychange", reloadOnDateChange);
window.addEventListener("focus", reloadOnDateChange);
window.addEventListener("pageshow", (event) => {
  if (event.persisted) reloadOnDateChange();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
