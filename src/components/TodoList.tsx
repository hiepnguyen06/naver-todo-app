import { VStack, Text } from "@chakra-ui/react";
import TodoItem from "./TodoItem";
import type { Todo } from "../types/TodoInterface";

interface Props {
	todos: Todo[];
	onToggle: (id: string) => void;
	onDelete: (id: string) => void;
	onEdit: (id: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete, onEdit }: Props) {
	if (todos.length === 0) {
		return (
			<Text color="gray.500" textAlign="center">
				No tasks yet. Add one!
			</Text>
		);
	}
	return (
		<VStack align="stretch" gap={3}>
			{todos.map((t) => (
				<TodoItem
					key={t.id}
					todo={t}
					onToggle={onToggle}
					onDelete={onDelete}
					onEdit={onEdit}
				/>
			))}
		</VStack>
	);
}
