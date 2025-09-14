import {
	Button,
	Dialog,
	Field,
	Input,
	Portal,
	Stack,
	Select,
	createListCollection,
	Textarea,
} from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import { useState } from "react";
import type { Priority, Todo } from "../types/TodoInterface";
import { todayString } from "../services/TodoServices";

type Props = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onAdd: (
		title: string,
		priority: Priority,
		date: string,
		note?: string
	) => void;
	loadTodo?: Todo;
	onEdit: (
		id: string,
		title: string,
		priority: Priority,
		date: string,
		note?: string
	) => void;
};

const priorities = createListCollection({
	items: [
		{ label: "Low", value: "low" as const },
		{ label: "Medium", value: "medium" as const },
		{ label: "High", value: "high" as const },
		{ label: "Urgent", value: "urgent" as const },
	],
});

export function TodoModal({
	open,
	onOpenChange,
	onAdd,
	loadTodo,
	onEdit,
}: Props) {
	const focusRef = useRef<HTMLInputElement | null>(null);

	const [title, setTitle] = useState("");
	const [priority, setPriority] = useState<Priority>("low");
	const [dueDate, setDueDate] = useState(todayString());
	const [note, setNote] = useState("");

	useEffect(() => {
		if (loadTodo) {
			setTitle(loadTodo.title);
			setPriority(loadTodo.priority);
			setDueDate(loadTodo.dueDate);
			setNote(loadTodo.note ? loadTodo.note : "");
		} else {
			setTitle("");
			setPriority("low");
			setDueDate(todayString());
			setNote("");
		}
	}, [loadTodo]);

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		const t = title.trim();
		if (!t) return;
		if (loadTodo) {
			onEdit(loadTodo.id, t, priority, dueDate, note);
		} else {
			onAdd(t, priority, dueDate, note);
		}
		setTitle("");
		setDueDate(todayString());
		setNote("");
	}

	return (
		<Dialog.Root
			open={open}
			onOpenChange={(e) => onOpenChange(e.open)}
			initialFocusEl={() => focusRef.current}
		>
			{/* No Dialog.Trigger here — opening is controlled by parent */}
			<Portal>
				<Dialog.Backdrop />
				<Dialog.Positioner>
					<Dialog.Content as="form" onSubmit={handleSubmit}>
						<Dialog.Header>
							<Dialog.Title>
								{loadTodo ? "Edit Todo" : "Add Todo"}
							</Dialog.Title>
						</Dialog.Header>

						<Dialog.Body pb="4">
							<Stack gap={4}>
								<Field.Root required>
									<Field.Label>
										Title
										<Field.RequiredIndicator />
									</Field.Label>
									<Input
										placeholder="Buy groceries"
										ref={focusRef}
										value={title}
										onChange={(e) =>
											setTitle(e.currentTarget.value)
										}
									/>
								</Field.Root>
								<Field.Root>
									<Field.Label>Notes</Field.Label>
									<Textarea
										placeholder="What do you need to get done?"
										value={note}
										onChange={(e) =>
											setNote(e.currentTarget.value)
										}
									></Textarea>
								</Field.Root>

								<Field.Root required>
									<Select.Root
										required
										collection={priorities}
										defaultValue={
											loadTodo ? [priority] : []
										}
										onValueChange={(e) => {
											const v = e.value[0];
											if (v) setPriority(v as Priority);
										}}
										positioning={{ sameWidth: true }}
									>
										<Select.Label>
											Priority <Field.RequiredIndicator />
										</Select.Label>

										<Select.Control>
											<Select.Trigger>
												<Select.ValueText placeholder="Select priority" />
											</Select.Trigger>
											<Select.IndicatorGroup>
												<Select.Indicator />
											</Select.IndicatorGroup>
											<Select.HiddenSelect
												name="priority"
												required
											/>
										</Select.Control>

										<Select.Positioner>
											<Select.Content>
												{priorities.items.map(
													(item) => (
														<Select.Item
															key={item.value}
															item={item}
														>
															<Select.ItemText>
																{item.label}
															</Select.ItemText>
														</Select.Item>
													)
												)}
											</Select.Content>
										</Select.Positioner>
									</Select.Root>
								</Field.Root>

								<Field.Root required>
									<Field.Label>
										Date
										<Field.RequiredIndicator />
									</Field.Label>
									<Input
										type="date"
										value={dueDate}
										onChange={(e) =>
											setDueDate(e.currentTarget.value)
										}
										min={todayString()}
									/>
								</Field.Root>
							</Stack>
						</Dialog.Body>

						<Dialog.Footer>
							<Dialog.ActionTrigger asChild>
								<Button type="button" variant="outline">
									Cancel
								</Button>
							</Dialog.ActionTrigger>
							<Button type="submit">Save</Button>
						</Dialog.Footer>
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
		</Dialog.Root>
	);
}
