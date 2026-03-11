import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* 1. CSS RESET & SELECTION */
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* Professional text selection color */
  ::selection {
    background-color: ${props => props.theme.colors.secondary};
    color: white;
  }

  /* 2. BASE BODY STYLES */
  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background-color: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    line-height: 1.6;
    min-height: 100vh;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* 3. TYPOGRAPHY LOGIC */
  h1, h2, h3, h4, h5, h6 {
    color: ${props => props.theme.colors.primary};
    font-weight: 800; /* Modern Bold Look */
    letter-spacing: -0.02em;
  }

  a {
    text-decoration: none;
    color: inherit;
    transition: ${props => props.theme.transitions.default};
  }

  /* 4. FORM & INTERACTIVE ELEMENTS */
  button {
    cursor: pointer;
    font-family: inherit;
    border: none;
    outline: none;
    background: none;
    transition: ${props => props.theme.transitions.default};
    
    &:active {
      transform: scale(0.96); /* Professional click feedback */
    }

    &:disabled {
      cursor: not-allowed;
      filter: grayscale(1);
    }
  }

  input, select, textarea {
    font-family: inherit;
    outline: none;
    &::placeholder {
      color: ${props => props.theme.colors.textMuted};
      opacity: 0.6;
    }
  }

  /* 5. SCROLLBAR (SaaS Minimal Look) */
  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 10px;
    &:hover {
      background: ${props => props.theme.colors.secondary};
    }
  }

  /* 6. UTILITY ANIMATIONS (For Lazy Loading Chunks) */
  .fade-in {
    animation: fadeIn 0.4s ease-out forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export default GlobalStyles;