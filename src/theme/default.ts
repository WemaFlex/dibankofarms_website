// src/theme/themeConfig.ts
import type { ThemeConfig } from 'antd';

const theme: ThemeConfig = {
  token: {
    // Extracted directly from your CSS :root variables
    colorPrimary: '#5B8C51',     // --theme-color
    colorInfo: '#5B8C51',
    colorWarning: '#EDDD5E',     // --theme-color-2
    colorTextBase: '#5C6672',    // --text
    colorTextHeading: '#0A2803', // --header
    colorBgBase: '#ffffff',      // --body
    colorBorder: '#CAD2D2',      // --border
    
    // Global Typography
    fontFamily: '"Nunito", sans-serif',
    fontSizeHeading1: 48,
    fontSizeHeading2: 36,
    fontSizeHeading3: 24,
    
    // Container metrics
    // One corner size for the whole site. In classes, use rounded-sm (also 4px).
    borderRadius: 4,
    borderRadiusLG: 4,
    borderRadiusSM: 4,
    boxShadow: 'none',
    boxShadowSecondary: 'none',
    boxShadowTertiary: 'none',
    wireframe: false,
  },
  components: {
    Button: {
      controlHeightLG: 52,
      fontWeight: 700,
      defaultShadow: 'none',
      primaryShadow: 'none',
      dangerShadow: 'none',
    },
    Card: {
      colorBgContainer: '#EDF2EC', // --bg
    }
  },
};

export default theme;