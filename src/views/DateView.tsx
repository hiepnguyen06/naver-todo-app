import type { Todo } from "../types/TodoInterface";
import { Text, Accordion, Span } from "@chakra-ui/react";
import { dayFromTodayString, todayString } from "../services/TodoServices";
import TodoItem from "../components/TodoItem";

interface Props {
	todos: Todo[];
	onToggle: (id: string) => void;
	onDelete: (id: string) => void;
	onEdit: (id: string) => void;
}

function loadDates(todos: Todo[]) {
	const dateSections: { value: string; title: string; todos: Todo[] }[] = [
		{ value: "overdue", title: "Overdue", todos: [] },
		{ value: "today", title: "Today", todos: [] },
		{ value: "tomorrow", title: "Tomorrow", todos: [] },
		{ value: "upcoming-3", title: "Next 3 Days", todos: [] },
		{ value: "upcoming-7", title: "Next 7 Days", todos: [] },
		{ value: "later", title: "Later", todos: [] },
	];

	if (todos.length === 0) return dateSections;

	const tomorrow = dayFromTodayString(1);
	const day3 = dayFromTodayString(3);
	const day7 = dayFromTodayString(7);

	for (const todo of todos) {
		if (!todo.dueDate) continue;

		if (todo.dueDate < todayString()) {
			dateSections
				.find((sec) => sec.value === "overdue")
				?.todos.push(todo);
		} else if (todo.dueDate === todayString()) {
			dateSections.find((sec) => sec.value === "today")?.todos.push(todo);
		} else if (todo.dueDate === tomorrow) {
			dateSections
				.find((sec) => sec.value === "tomorrow")
				?.todos.push(todo);
		} else if (todo.dueDate <= day3) {
			dateSections
				.find((sec) => sec.value === "upcoming-3")
				?.todos.push(todo);
		} else if (todo.dueDate <= day7) {
			dateSections
				.find((sec) => sec.value === "upcoming-7")
				?.todos.push(todo);
		} else {
			dateSections.find((sec) => sec.value === "later")?.todos.push(todo);
		}
	}

	return dateSections.filter((d) => d.todos.length > 0);
}

export default function DateView({ todos, onDelete, onToggle, onEdit }: Props) {
	if (todos.length === 0) {
		return (
			<Text color="gray.500" textAlign="center">
				No tasks yet. Add one!
			</Text>
		);
	}

	const dateSections = loadDates(todos);

	return (
		<Accordion.Root
			multiple
			collapsible
			defaultValue={dateSections.map((d) => d.value)}
		>
			{dateSections.map((item, index) => (
				<Accordion.Item key={index} value={item.value}>
					<Accordion.ItemTrigger>
						<Span flex="1">
							{item.title} ({item.todos.length})
						</Span>
						<Accordion.ItemIndicator />
					</Accordion.ItemTrigger>
					<Accordion.ItemContent>
						{item.todos.map((todo) => (
							<Accordion.ItemBody key={todo.id}>
								<TodoItem
									key={todo.id}
									todo={todo}
									onToggle={onToggle}
									onDelete={onDelete}
									onEdit={onEdit}
								></TodoItem>
							</Accordion.ItemBody>
						))}
					</Accordion.ItemContent>
				</Accordion.Item>
			))}
		</Accordion.Root>
	);
}
