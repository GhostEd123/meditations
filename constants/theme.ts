/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    primary: '#8E97FD',      // Main purple
    secondary: '#FFC97E',    // Yellow/Orange from illustrations
    darkText: '#3F414E',     // Headers, main text
    lightText: '#A1A4B2',    // Subtitles, placeholders
    inputBackground: '#F2F3F7',
    googleBlue: '#7583CA',   // 'CONTINUE WITH FACEBOOK' color in the design looks purplish
    facebookBlue: '#7583CA', // Facebook colored button
    googleOutline: '#EBEAEC',// Outline for google button
    bgLight: '#FAF8F5',      // Light cream background for auth
    topicCard1: '#8E97FD',
    topicCard2: '#FFC97E',
    topicCard3: '#FA6E5A',
    topicCard4: '#FEB18F',
    topicCard5: '#FFCF86',
    topicCard6: '#6CB28E',
    topicCard7: '#3F414E',
    topicCard8: '#D9A5B5',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    primary: '#8E97FD',
    secondary: '#FFC97E',
    darkText: '#F6F1FB',     // Inverted for dark mode
    lightText: '#E6E7ED',
    inputBackground: '#333333',
    googleBlue: '#7583CA',
    facebookBlue: '#7583CA',
    googleOutline: '#333333',
    bgLight: '#1A1A1A',
    topicCard1: '#8E97FD',
    topicCard2: '#FFC97E',
    topicCard3: '#FA6E5A',
    topicCard4: '#FEB18F',
    topicCard5: '#FFCF86',
    topicCard6: '#6CB28E',
    topicCard7: '#3F414E',
    topicCard8: '#D9A5B5',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
