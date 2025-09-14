import { Button, CloseButton, Dialog, Portal } from "@chakra-ui/react";

type Props = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	deleteTodos: () => void;
};

export default function ({ open, onOpenChange, deleteTodos }: Props) {
	return (
		<Dialog.Root
			role="alertdialog"
			open={open}
			onOpenChange={(e) => onOpenChange(e.open)}
		>
			<Portal>
				<Dialog.Backdrop />
				<Dialog.Positioner>
					<Dialog.Content>
						<Dialog.Header>
							<Dialog.Title>Are you sure?</Dialog.Title>
						</Dialog.Header>
						<Dialog.Body>
							<p>
								This action cannot be undone. Are you sure you
								want to delete all your todos?
							</p>
						</Dialog.Body>
						<Dialog.Footer>
							<Dialog.ActionTrigger asChild>
								<Button variant="outline">Cancel</Button>
							</Dialog.ActionTrigger>
							<Button colorPalette="red" onClick={deleteTodos}>
								Delete
							</Button>
						</Dialog.Footer>
						<Dialog.CloseTrigger asChild>
							<CloseButton size="sm" />
						</Dialog.CloseTrigger>
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
		</Dialog.Root>
	);
}
