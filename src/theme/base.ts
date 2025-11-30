// Simple theme interface for Bootstrap-based theming
export interface BootstrapTheme {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    danger: string;
    info: string;
    light: string;
    dark: string;
  };
  general: {
    borderRadius: string;
  };
  sidebar: {
    width: string;
    background: string;
  };
  header: {
    height: string;
    background: string;
  };
}

const PureLightTheme: BootstrapTheme = {
  colors: {
    primary: '#0d6efd',
    secondary: '#6c757d',
    success: '#198754',
    warning: '#ffc107',
    danger: '#dc3545',
    info: '#0dcaf0',
    light: '#f8f9fa',
    dark: '#212529'
  },
  general: {
    borderRadius: '0.375rem'
  },
  sidebar: {
    width: '280px',
    background: '#222'
  },
  header: {
    height: '64px',
    background: '#fff'
  }
};

export function themeCreator(theme: string): BootstrapTheme {
  return themeMap[theme];
}

const themeMap: { [key: string]: BootstrapTheme } = {
  PureLightTheme
};
