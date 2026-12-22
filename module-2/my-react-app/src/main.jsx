import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import TitleUpdater from './exercises/titleUpdater.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TitleUpdater />
  </StrictMode>
);

