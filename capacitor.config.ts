import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.valenuts.app',
  appName: 'Valenuts',
  webDir: 'out',
  server: {
    url: 'https://www.valenuts.com',
    cleartext: false
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#2d5016',
    overScrollMode: 'never',
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 2000,
      backgroundColor: '#2d5016',
      showSpinner: false,
    },
  },
};

export default config;
