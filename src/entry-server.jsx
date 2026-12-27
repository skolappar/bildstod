// The same screens, drawn by the server: the page a visitor or a search engine gets already has its text.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export const rita = (path) => renderToString(<App path={path} />);
