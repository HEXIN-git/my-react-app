import { useTheme } from "../context/ThemeContext";

const ThemeButton = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button onClick={toggleTheme}>
            テーマ切り替え（今のモード: {theme}）
        </button>
    );
};

export default ThemeButton;
