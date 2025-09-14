import type { Todo, Priority } from "../types/TodoInterface";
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
	const prioritySections: {
		value: Priority;
		title: string;
		todos: Todo[];
	}[] = [
		{ value: "urgent", title: "Urgent", todos: [] },
		{ value: "high", title: "High", todos: [] },
		{ value: "medium", title: "Medium", todos: [] },
		{ value: "low", title: "Low", todos: [] },
	];

	if (todos.length === 0) return prioritySections;

	// distribute todos into their matching section
	todos.forEach((todo) => {
		const section = prioritySections.find((s) => s.value === todo.priority);
		if (section) {
			section.todos.push(todo);
		}
	});

	return prioritySections;
}

export default function PriorityView({
	todos,
	onToggle,
	onDelete,
	onEdit,
}: Props) {
	if (todos.length === 0) {
		return (
			<Text color="gray.500" textAlign="center">
				No tasks yet. Add one!
			</Text>
		);
	}

	const prioritySections = loadSections(todos);

	return (
		<Accordion.Root
			multiple
			collapsible
			defaultValue={prioritySections.map((d) => d.value)}
		>
			{prioritySections.map((item, index) => (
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
