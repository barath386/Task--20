import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { store } from './app/store';
import { theme } from './styles/Theme';
import App from './App';

/**
 * 🏥 PROFESSIONAL INTEGRATION TEST
 * Namma App-ku Redux Store matrum ThemeProvider romba mukkiyam.
 * Testing-laயும் athe environment-ah recreate panna porom.
 */

const ReduxThemeProviderWrapper = ({ children }) => (
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  </Provider>
);

test('renders HealthSync Dashboard and Navbar', async () => {
  render(
    <ReduxThemeProviderWrapper>
      <App />
    </ReduxThemeProviderWrapper>
  );

  // 1. Logo check panroam
  const logoElement = screen.getByText(/HealthSync/i);
  expect(logoElement).toBeInTheDocument();

  // 2. Dashboard sections check panroam
  const welcomeText = screen.getByText(/New Appointment/i);
  expect(welcomeText).toBeInTheDocument();

  // 3. Status indicator check panroam
  const statusElement = screen.getByText(/Live System/i);
  expect(statusElement).toBeInTheDocument();
});