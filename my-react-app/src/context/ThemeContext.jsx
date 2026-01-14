import { useContext, useState, createContext } from 'react';


// 1,创建主题上下文
const ThemeContext = createContext(null);

// 1,自定义 Hook 以便于使用主题上下文
export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');// 默认主题为 light
    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

//3,自定义 Hook 以便于使用主题上下文
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}

