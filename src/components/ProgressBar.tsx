import { HStack, Progress } from "@chakra-ui/react";

export default function ProgressBar({ percent }: { percent: number }) {
	return (
		<Progress.Root value={percent}>
			<HStack gap="5">
				<Progress.Label>Progress</Progress.Label>
				<Progress.Track flex="1" colorPalette={"cyan"}>
					<Progress.Range />
				</Progress.Track>
				<Progress.ValueText>{Math.round(percent)}%</Progress.ValueText>
			</HStack>
		</Progress.Root>
	);
}
