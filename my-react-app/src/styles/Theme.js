export const theme = {
  colors: {
    // Core Branding
    primary: '#1e293b',    // Slate Dark (Deep Professional)
    secondary: '#6366f1',  // Indigo (Modern SaaS Blue)
    accent: '#8b5cf6',     // Violet (For Analytics/Gradients)
    
    // Status Colors
    success: '#10b981',    // Emerald Green
    warning: '#f59e0b',    // Amber
    danger: '#ef4444',     // Rose Red
    
    // UI Neutrals
    background: '#f8fafc', // Ultra Light Slate
    surface: '#ffffff',    // Card Background
    text: '#334155',       // Primary Text
    textMuted: '#64748b',  // Secondary/Description Text
    border: '#e2e8f0',     // Soft Dividers
    
    // Professional Gradients
    gradients: {
      main: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
      hero: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
      glass: 'rgba(255, 255, 255, 0.1)',
    }
  },
  
  // Shadows & Elevation
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  },

  // Layout & Spacing
  radius: {
    sm: '8px',
    md: '12px',
    lg: '20px', // For main dashboard cards
    full: '9999px',
  },

  transitions: {
    default: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  }
};