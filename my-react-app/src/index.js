import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { store } from './app/store';
import { theme } from './styles/Theme';
import GlobalStyles from './styles/GlobalStyles';
import App from './App';

/**
 * 🏥 HEALTHSYNC ROOT CONFIGURATION
 * 1. Provider: Redux Store-ah full app-ku connect pannuthu.
 * 2. ThemeProvider: Styled Components theme variables-ah (colors/spacing) inject pannuthu.
 * 3. GlobalStyles: CSS Reset matrum base typography-ah apply pannuthu.
 */

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        {/* 🚀 App.js kulla thaan Lazy Loading & Suspense logic iruku */}
        <App />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);