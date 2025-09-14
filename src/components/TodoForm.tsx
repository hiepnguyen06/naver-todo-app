import { HStack, Input, Button } from "@chakra-ui/react";
import { useState } from "react";
import type { Priority } from "../types/TodoInterface";

interface Props {
	onAdd: (title: string, priority: Priority) => void;
}

export default function TodoForm({ onAdd }: Props) {
	const [title, setTitle] = useState("");
	const [priority] = useState<Priority>("medium"); // keep simple; later add a select

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		const t = title.trim();
		if (!t) return;
		onAdd(t, priority);
		setTitle("");
	}

	return (
		<HStack as="form" onSubmit={handleSubmit} gap={2}>
			<Input
				placeholder="Add a task..."
				value={title}
				onChange={(e) => setTitle(e.target.value)}
			/>
			<Button type="submit" colorScheme="teal">
				Add
			</Button>
		</HStack>

	);
}
