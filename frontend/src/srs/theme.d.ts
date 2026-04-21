import { PaletteOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    gradient: {
      primary: string;
      navbar: string;
    };
  }

  interface PaletteOptions {
    gradient?: {
      primary?: string;
      navbar?: string;
    };
  }
}