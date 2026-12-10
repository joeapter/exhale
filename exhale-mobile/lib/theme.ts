import { Platform } from "react-native";

export const colors = {
  espresso: "#3D2E22",
  espressoSoft: "#5C493A",
  forest: "#465D45",
  sage: "#5A7A5A",
  clay: "#B49080",
  clayDark: "#986F61",
  candle: "#C0763A",
  rose: "#B85F50",
  taupe: "#8F8174",
  taupeLight: "#B9AA9C",
  linen: "#F8F2EA",
  parchment: "#FFFDF9",
  sand: "#EFE1D2",
  mist: "#F2EAE0",
  white: "#FFFFFF",
  overlay: "rgba(61, 46, 34, 0.42)",
  hairline: "rgba(184, 144, 128, 0.22)",
  hairlineStrong: "rgba(184, 144, 128, 0.38)",
};

export const fonts = {
  display: Platform.select({
    ios: "Georgia",
    android: "serif",
    default: "serif",
  }) as string,
  body: Platform.select({
    ios: "Avenir Next",
    android: "sans-serif",
    default: "System",
  }) as string,
};

export const radius = {
  sm: 10,
  md: 18,
  lg: 26,
  pill: 999,
};

export const shadow = Platform.select({
  ios: {
    shadowColor: colors.espresso,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
  },
  android: {
    elevation: 3,
  },
  default: {},
})!;

export const statusColors: Record<string, string> = {
  DRAFT: colors.taupe,
  PUBLISHED: colors.sage,
  SOLD_OUT: colors.candle,
  COMPLETED: colors.taupe,
  CANCELED: colors.rose,
  PENDING: colors.candle,
  CONFIRMED: colors.sage,
  WAITLISTED: colors.taupe,
  REFUNDED: colors.taupe,
  PAID: colors.sage,
};

export function tint(hex: string, alphaHex = "22") {
  return `${hex}${alphaHex}`;
}
