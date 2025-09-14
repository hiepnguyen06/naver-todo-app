import type { Todo } from "../types/TodoInterface";

export function getPercentCompletition(todos: readonly Todo[]): number {
	if (todos.length == 0) return 0;
	return (todos.filter((todo) => todo.completed).length / todos.length) * 100;
}

export function dateString(date: Date) {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${day}`;
}

export function toDDMMYY(dateStr: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) { // "YYYY-MM-DD"
    const [y, m, d] = dateStr.split("-");
    return `${d}/${m}/${y.slice(-2)}`;
  }
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return formatDDMMYY(d);
}

export function formatDDMMYY(date: Date) {
	const dd = String(date.getDate()).padStart(2, "0");
	const mm = String(date.getMonth() + 1).padStart(2, "0");
	const yy = String(date.getFullYear()).slice(-2);
	return `${dd}/${mm}/${yy}`;
}

export function todayString() {
	return dateString(new Date());
}

export function dayFromTodayString(n: number) {
	const d = new Date();
	d.setDate(d.getDate() + n);
	return dateString(d);
}
