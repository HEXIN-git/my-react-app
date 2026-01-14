import ThemeButton from "./ThemeButton";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
    const { theme } = useTheme();  // ✅ 从 ThemeContext 取 theme

    return (
        <header
            className="app-header"
            style={{
                backgroundColor: theme === "light" ? "#f0f0f0" : "#333",
                color: theme === "light" ? "#000" : "#fff",
                padding: "1rem",
                textAlign: "center",
            }}
        >
            <h1>My React App</h1>
            <ThemeButton />
        </header>
    );
};

export default Header;
