import { useColorMode, ColorModeButton } from "./ui/color-mode";

export default function () {
	const { toggleColorMode } = useColorMode();
	return <ColorModeButton onClick={toggleColorMode}></ColorModeButton>;
}
