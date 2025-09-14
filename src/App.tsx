import { useEffect, useState } from "react";
import type { Todo, Priority } from "./types/TodoInterface";
import {
	Container,
	Heading,
	VStack,
	HStack,
	Button,
	Tabs,
	Spacer,
	IconButton,
} from "@chakra-ui/react";
import TodoList from "./components/TodoList";
import ThemeToggle from "./components/ColorModeToggle";
import { TodoModal } from "./components/TodoModal";
import { Toaster, toaster } from "./components/ui/toaster";
import ProgressBar from "./components/ProgressBar";
import { getPercentCompletition } from "./services/TodoServices";
import { FaTrash } from "react-icons/fa";
import DateView from "./views/DateView";
import PriorityView from "./views/PriorityView";
import StatusView from "./views/StatusView";
import AlertDialog from "./components/AlertDialog";

export default function App() {
	const [openModal, setOpenModal] = useState(false); // todo modal
	const [openAlert, setOpenAlert] = useState(false);
	const [todoEdit, setTodoEdit] = useState<Todo>();
	// Start empty; load from localStorage once
	const [todos, setTodos] = useState<Todo[]>(() => {
		const stored = localStorage.getItem("todos");
		return stored ? JSON.parse(stored) : [];
	});

	// Save any changes
	useEffect(() => {
		localStorage.setItem("todos", JSON.stringify(todos));
	}, [todos]);

	function addTodo(
		title: string,
		priority: Priority,
		dueDate: string,
		note?: string
	) {
		const newTodo: Todo = {
			id: crypto.randomUUID(),
			title,
			completed: false,
			priority,
			dueDate,
			note,
		};
		setTodos([newTodo, ...todos]);
		setOpenModal(false);
		toaster.create({
			title: "Your task has been created!",
			type: "success",
		});
	}

	function toggleTodo(id: string) {
		setTodos(
			todos.map((t) =>
				t.id === id
					? {
							...t,
							completed: !t.completed,
					  }
					: t
			)
		);
		toaster.create({
			title: "Your task's status has been updated!",
			type: "info",
		});
	}

	function deleteTodo(id: string) {
		setTodos(todos.filter((t) => t.id !== id));
		toaster.create({
			title: "Your task has been deleted!",
			type: "info",
		});
	}

	function deleteAllTodos() {
		setTodos([]);
		setOpenAlert(false);
		toaster.create({
			title: "Your task has been deleted!",
			type: "info",
		});
	}

	function loadTodoForEdit(id: string) {
		setTodoEdit(todos.find((todo) => todo.id === id));
		setOpenModal(true);
	}

	function updateTodo(
		id: string,
		title: string,
		priority: Priority,
		dueDate: string
	) {
		setTodos(
			todos.map((t) =>
				t.id === id ? { ...t, title, priority, dueDate } : t
			)
		);
		setTodoEdit(undefined);
		setOpenModal(false);
		toaster.create({
			title: "Your task has been updated!",
			type: "success",
		});
	}

	const handleOpenChange = (nextOpen: boolean) => {
		setOpenModal(nextOpen);
		if (!nextOpen) {
			setTodoEdit(undefined);
		}
	};

	return (
		<Container maxW="2xl" py={10}>
			<HStack justify="flex-end">
				<ThemeToggle />
			</HStack>
			<VStack align="stretch" gap={6}>
				<Heading size="2xl">My Todos</Heading>
				<ProgressBar percent={getPercentCompletition(todos)} />
				<HStack>
					<Button
						onClick={() => setOpenModal(true)}
						colorPalette={"cyan"}
					>
						New Task
					</Button>
					<Spacer />
					<IconButton
						aria-label="delete"
						variant="plain"
						onClick={() => setOpenAlert(true)}
						colorPalette={"cyan"}
					>
						<FaTrash />
					</IconButton>
				</HStack>
				<TodoModal
					open={openModal}
					onOpenChange={handleOpenChange}
					onAdd={addTodo}
					loadTodo={todoEdit}
					onEdit={updateTodo}
				/>
				<AlertDialog
					open={openAlert}
					onOpenChange={setOpenAlert}
					deleteTodos={deleteAllTodos}
				></AlertDialog>

				<Tabs.Root
					defaultValue="all"
					variant={"line"}
					colorPalette={"cyan"}
				>
					<Tabs.List>
						<Tabs.Trigger value="all">All</Tabs.Trigger>
						<Tabs.Trigger value="dates">By Dates</Tabs.Trigger>
						<Tabs.Trigger value="priority">
							By Priority
						</Tabs.Trigger>
						<Tabs.Trigger value="status">By Status</Tabs.Trigger>
						<Tabs.Indicator />
					</Tabs.List>
					<Tabs.Content value="all">
						<TodoList
							todos={todos}
							onToggle={toggleTodo}
							onDelete={deleteTodo}
							onEdit={loadTodoForEdit}
						/>
					</Tabs.Content>
					<Tabs.Content value="dates">
						<DateView
							todos={todos}
							onDelete={deleteTodo}
							onToggle={toggleTodo}
							onEdit={loadTodoForEdit}
						></DateView>
					</Tabs.Content>
					<Tabs.Content value="priority">
						<PriorityView
							todos={todos}
							onDelete={deleteTodo}
							onToggle={toggleTodo}
							onEdit={loadTodoForEdit}
						></PriorityView>
					</Tabs.Content>
					<Tabs.Content value="status">
						<StatusView
							todos={todos}
							onDelete={deleteTodo}
							onToggle={toggleTodo}
							onEdit={loadTodoForEdit}
						></StatusView>
					</Tabs.Content>
				</Tabs.Root>
			</VStack>
			<Toaster />
		</Container>
	);
}
