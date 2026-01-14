import { ThemeProvider } from './context/ThemeContext';
import Header from './context/Header';
import MainContent from './context/mainContent';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <Header />
        <MainContent />
      </div>
    </ThemeProvider>
  );
}

export default App;