import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
};

const colors = {
  brand: {
    primary: '#14b8a6',
    secondary: '#8b5cf6',
  },
  background: {
    default: '#111827',
    card: 'rgba(255, 255, 255, 0.05)',
  },
};

const styles = {
  global: {
    body: {
      bg: 'background.default',
      color: 'white',
    },
  },
};

const components = {
  Card: {
    baseStyle: {
      container: {
        background: 'background.card',
        backdropFilter: 'blur(12px)',
        borderRadius: 'xl',
        borderWidth: '1px',
        borderColor: 'whiteAlpha.100',
        transition: 'all 0.3s ease',
        _hover: {
          transform: 'translateY(-2px)',
          boxShadow: '0 12px 48px rgba(0, 0, 0, 0.1)',
        },
      },
    },
  },
  Button: {
    baseStyle: {
      borderRadius: 'lg',
      fontWeight: 'semibold',
      transition: 'all 0.3s ease',
    },
    variants: {
      primary: {
        bg: 'brand.primary',
        color: 'white',
        _hover: {
          bg: 'brand.primary',
          opacity: 0.9,
          transform: 'translateY(-1px)',
        },
      },
      secondary: {
        bg: 'brand.secondary',
        color: 'white',
        _hover: {
          bg: 'brand.secondary',
          opacity: 0.9,
          transform: 'translateY(-1px)',
        },
      },
    },
  },
};

export const theme = extendTheme({
  config,
  colors,
  styles,
  components,
});