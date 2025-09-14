import type { Todo } from "../types/TodoInterface";
import { Text, Accordion, Span } from "@chakra-ui/react";
import TodoItem from "../components/TodoItem";

interface Props {
	todos: Todo[];
	onToggle: (id: string) => void;
	onDelete: (id: string) => void;
	onEdit: (id: string) => void;
}

function loadSections(todos: Todo[]) {
	// explicitly typed sections so value must be a Priority
	const statusSections: {
		value: string;
		title: string;
		todos: Todo[];
	}[] = [
		{ value: "not-completed", title: "Not Completed", todos: [] },
		{ value: "completed", title: "Completed", todos: [] },
	];

	if (todos.length === 0) return statusSections;

	// distribute todos into their matching section
	todos.forEach((todo) => {
		if (todo.completed) {
			statusSections
				.find((s) => s.value === "completed")
				?.todos.push(todo);
		} else {
			statusSections
				.find((s) => s.value === "not-completed")
				?.todos.push(todo);
		}
	});

	return statusSections;
}

export default function StatusView({ todos, onToggle, onDelete, onEdit }: Props) {
	if (todos.length === 0) {
		return (
			<Text color="gray.500" textAlign="center">
				No tasks yet. Add one!
			</Text>
		);
	}

	const statusSections = loadSections(todos);

	return (
		<Accordion.Root
			multiple
			collapsible
			defaultValue={statusSections.map((d) => d.value)}
		>
			{statusSections.map((item, index) => (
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
