import { ExpoConfig, ConfigContext } from "expo/config";

const VARIANT = process.env.APP_VARIANT ?? "staging";
const isProd = VARIANT === "production";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: isProd ? "grocery" : "grocery (Staging)",
  slug: isProd ? "grocery" : "grocery-staging",
  scheme: isProd ? "grocery" : "grocery-staging",
  version: config.version ?? "1.0.0",
  orientation: config.orientation ?? "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: config.userInterfaceStyle ?? "light",
  newArchEnabled: (config as any).newArchEnabled ?? true,
  splash: {
    image: "./assets/splash-icon.png",
    resizeMode: "contain",
    backgroundColor: "#ffffff",
  },
  ios: {
    ...config.ios,
    bundleIdentifier: isProd
      ? "com.company.grocery"
      : "com.company.grocery.staging",
    supportsTablet: true,
  },
  android: {
    ...config.android,
    package: isProd ? "com.company.grocery" : "com.company.grocery.staging",
    adaptiveIcon: {
      foregroundImage:
        config.android?.adaptiveIcon?.foregroundImage ??
        "./assets/adaptive-icon.png",
      backgroundColor:
        config.android?.adaptiveIcon?.backgroundColor ?? "#ffffff",
    },
    edgeToEdgeEnabled: (config.android as any)?.edgeToEdgeEnabled ?? true,
  },
  web: {
    ...config.web,
    favicon: config.web?.favicon ?? "./assets/favicon.png",
  },
  plugins: config.plugins ?? ["expo-font"],
  extra: {
    ...config.extra,
    appVariant: VARIANT,
    apiBaseUrl: isProd
      ? process.env.EXPO_PUBLIC_API_URL_PROD
      : process.env.EXPO_PUBLIC_API_URL_STAGING,
  },
  runtimeVersion: { policy: "appVersion" },
});


