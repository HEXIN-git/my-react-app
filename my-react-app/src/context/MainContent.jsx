import { useTheme } from "../context/ThemeContext";

const MainContent = () => {
    const { theme } = useTheme();
    return (
        <main className="main-content" style={{
            backgroundColor: theme === "light" ? "#fff" : "#222",
            color: theme === "light" ? "#000" : "#ddd",
        }}>
            <h2>現在のテーマ: {theme}</h2>
            <p>これはメインコンテンツエリアです。</p>
        </main>
    );
}
export default MainContent;