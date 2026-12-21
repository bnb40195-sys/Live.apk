import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { LanguageProvider } from './i18n/LanguageContext';
import { DataSaverProvider } from './context/DataSaverContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <DataSaverProvider>
      <App />
    </DataSaverProvider>
  </LanguageProvider>
);
