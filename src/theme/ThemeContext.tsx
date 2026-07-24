import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from '@mui/material';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  mode: 'dark',
  toggleTheme: () => {},
  setMode: () => {}
});

export const useThemeContext = () => useContext(ThemeContext);

export const CustomThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('devops_portfolio_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'dark';
  });

  useEffect(() => {
    localStorage.setItem('devops_portfolio_theme', mode);
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [mode]);

  const toggleTheme = () => {
    setModeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === 'light'
            ? {
                primary: {
                  main: '#1E64D6',
                  light: '#4B87E8',
                  dark: '#1248A1',
                  contrastText: '#FFFFFF'
                },
                secondary: {
                  main: '#0284C7',
                  light: '#38BDF8',
                  dark: '#0369A1'
                },
                background: {
                  default: '#FAFAFC',
                  paper: '#FFFFFF'
                },
                text: {
                  primary: '#0F172A',
                  secondary: '#475569'
                },
                divider: 'rgba(15, 23, 42, 0.08)'
              }
            : {
                primary: {
                  main: '#3B82F6',
                  light: '#60A5FA',
                  dark: '#1D4ED8',
                  contrastText: '#FFFFFF'
                },
                secondary: {
                  main: '#38BDF8',
                  light: '#7DD3FC',
                  dark: '#0284C7'
                },
                background: {
                  default: '#0B0F19',
                  paper: '#111827'
                },
                text: {
                  primary: '#F8FAFC',
                  secondary: '#94A3B8'
                },
                divider: 'rgba(248, 250, 252, 0.1)'
              })
        },
        typography: {
          fontFamily: [
            'Inter',
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'Roboto',
            '"Helvetica Neue"',
            'Arial',
            'sans-serif'
          ].join(','),
          h1: { fontWeight: 800, letterSpacing: '-0.02em' },
          h2: { fontWeight: 700, letterSpacing: '-0.01em' },
          h3: { fontWeight: 700 },
          h4: { fontWeight: 600 },
          h5: { fontWeight: 600 },
          h6: { fontWeight: 600 },
          button: { textTransform: 'none', fontWeight: 600 }
        },
        shape: {
          borderRadius: 12
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 10,
                padding: '8px 20px',
                transition: 'all 0.25s ease-in-out',
                boxShadow: 'none',
                '&:hover': {
                  boxShadow: '0 4px 14px 0 rgba(0,0,0,0.15)',
                  transform: 'translateY(-1px)'
                }
              }
            }
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: 16,
                backgroundImage: 'none',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease'
              }
            }
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: 'none'
              }
            }
          },
          MuiChip: {
            styleOverrides: {
              root: {
                borderRadius: 8,
                fontWeight: 500
              }
            }
          }
        }
      }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, setMode }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
