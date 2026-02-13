import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import { ToastProvider } from './context/ToastContext';

function App() {
    return (
        <ToastProvider>
            <div className="App">
                <Routes>
                    <Route path="/" element={<Home />} />
                </Routes>
            </div>
        </ToastProvider>
    );
}

export default App;

