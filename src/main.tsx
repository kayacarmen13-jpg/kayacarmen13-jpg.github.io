import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Note: no <StrictMode> here. StrictMode double-runs effects in development,
// which would duplicate the terminal's typed opening lines. Production is
// unaffected either way.
ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
