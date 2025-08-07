import { createTheme, useTheme as useMuiTheme } from '@mui/material/styles';

import type {} from '@mui/x-date-pickers/themeAugmentation';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#3B7F4B',
      light: '#66A36F',
      dark: '#2F5C39',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#F4F4F2',
      light: '#F8F8F7',
      dark: '#D3D3D1',
      contrastText: '#1E1E1E',
    },
    error: {
      main: '#E05248',
      light: '#F2B8B5',
      dark: '#C63C36',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#EAAE3B',
      light: '#FFF3C5',
      dark: '#C68C22',
    },
    info: {
      main: '#C3D7E8',
      light: '#E6EFF6',
      dark: '#9AB6CB',
    },
    success: {
      main: '#4B8758',
      light: '#EDF8ED',
      dark: '#3A6C45',
    },
    text: {
      primary: '#1E1E1E',
      secondary: '#7A7A7A',
      disabled: '#A3A3A3',
    },
    background: {
      default: '#FDFDFB',
      paper: '#FFFFFF',
    },
    divider: '#E1E2DE',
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
      'sans-serif',
    ].join(','),
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow:
            '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        },
      },
    },
    MuiPickersDay: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          margin: '0 2px',
          borderRadius: '50%',
          transition:
            'background-color 0.2s ease-in-out, color 0.2s ease-in-out',
          '&:hover': {
            backgroundColor: '#EDF8ED',
          },
          '&.Mui-selected': {
            backgroundColor: '#4B8758',
            color: '#ffffff',
            '&:hover': {
              backgroundColor: '#4B8758',
            },
            '&:focus': {
              backgroundColor: '#4B8758',
            },
          },
          '&:not(.Mui-selected):hover': {
            backgroundColor: '#F6F6F5',
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        outlined: {
          top: '-5px',
        },
        shrink: {
          transform: 'translate(14px, -5px) scale(0.75)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&.MuiInputBase-colorPrimary:hover .MuiOutlinedInput-notchedOutline':
            {
              borderColor: '#3B7F4B',
            },
        },
      },
    },
  },
});

export const useTheme = () => {
  return useMuiTheme();
};
