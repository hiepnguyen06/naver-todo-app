import {
	HStack,
	Text,
	Checkbox,
	IconButton,
	Tag,
	Spacer,
	VStack,
} from "@chakra-ui/react";
import type { Todo } from "../types/TodoInterface";
import { VscChromeClose } from "react-icons/vsc";
import { CiCalendarDate } from "react-icons/ci";
import { GiSandsOfTime } from "react-icons/gi";
import { MdEdit } from "react-icons/md";
import { toDDMMYY } from "../services/TodoServices";

interface Props {
	todo: Todo;
	onToggle: (id: string) => void;
	onDelete: (id: string) => void;
	onEdit: (id: string) => void;
}

function colorFromPriority(todo: Todo) {
	switch (todo.priority) {
		case "low":
			return "gray";
		case "medium":
			return "blue";
		case "high":
			return "orange";
		case "urgent":
			return "red";
	}
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
	return (
		<HStack justify="space-between" p={3} borderWidth="1px" rounded="md">
			<Checkbox.Root
				id={`todo-${todo.id}`}
				checked={todo.completed}
				onCheckedChange={() => onToggle(todo.id)} /* flip in parent */
				colorPalette={"cyan"}
			>
				<Checkbox.HiddenInput />
				<Checkbox.Control />
				<VStack align={"start"}>
					<Checkbox.Label>
						<Text as={todo.completed ? "s" : undefined}>
							{todo.title}
						</Text>
					</Checkbox.Label>
					<HStack>
						<Tag.Root
							variant="subtle"
							colorPalette={colorFromPriority(todo)}
						>
							<GiSandsOfTime />
							<Tag.Label>{todo.priority}</Tag.Label>
						</Tag.Root>
						<Tag.Root variant="subtle" colorPalette={"gray"}>
							<CiCalendarDate />
							<Tag.Label>{toDDMMYY(todo.dueDate)}</Tag.Label>
						</Tag.Root>
					</HStack>
				</VStack>
			</Checkbox.Root>

			<Spacer />
			<IconButton
				aria-label="Edit"
				variant="ghost"
				onClick={() => onEdit(todo.id)}
			>
				<MdEdit />
			</IconButton>

			<IconButton
				aria-label="Delete"
				variant="ghost"
				onClick={() => onDelete(todo.id)}
			>
				<VscChromeClose />
			</IconButton>
		</HStack>
	);
}
