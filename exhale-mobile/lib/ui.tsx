import type { ReactNode } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { colors, fonts, radius, shadow, statusColors, tint } from "./theme";

type ButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "outline" | "ghost";
  style?: StyleProp<ViewStyle>;
};

export function Screen({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <SafeAreaView style={[styles.screen, style]}>{children}</SafeAreaView>;
}

export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <Screen style={styles.loading}>
      <ActivityIndicator color={colors.clay} />
      <Text style={styles.loadingLabel}>{label}</Text>
    </Screen>
  );
}

export function BrandMark({ centered = false }: { centered?: boolean }) {
  return (
    <View style={[styles.brand, centered && styles.brandCentered]}>
      <Text style={styles.brandName}>EXHALE</Text>
      <Text style={styles.brandSub}>ADMIN</Text>
    </View>
  );
}

export function PageHeader({
  eyebrow = "EXHALE ADMIN",
  title,
  subtitle,
  meta,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  meta?: string;
  action?: ReactNode;
}) {
  return (
    <View style={styles.headerShell}>
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.pageTitle}>{title}</Text>
          {subtitle ? <Text style={styles.pageSubtitle}>{subtitle}</Text> : null}
          {meta ? <Text style={styles.pageMeta}>{meta}</Text> : null}
        </View>
        {action ? <View style={styles.headerAction}>{action}</View> : null}
      </View>
    </View>
  );
}

export function Card({
  children,
  style,
  pressed = false,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  pressed?: boolean;
}) {
  return <View style={[styles.card, pressed && styles.cardPressed, style]}>{children}</View>;
}

export function SectionTitle({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.sectionTitle, style]}>{children}</Text>;
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return <Text style={styles.fieldLabel}>{children}</Text>;
}

export function StatusBadge({ status }: { status: string }) {
  const color = statusColors[status] ?? colors.taupe;
  return (
    <View style={[styles.badge, { backgroundColor: tint(color) }]}>
      <Text style={[styles.badgeText, { color }]}>{status.replaceAll("_", " ")}</Text>
    </View>
  );
}

export function Pill({
  label,
  active,
  onPress,
  style,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.78}
      style={[styles.pill, active && styles.pillActive, style]}
    >
      <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function Button({
  label,
  onPress,
  disabled,
  loading,
  variant = "primary",
  style,
}: ButtonProps) {
  const isPrimary = variant === "primary";
  const isGhost = variant === "ghost";

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.82}
      style={[
        styles.button,
        isPrimary && styles.buttonPrimary,
        variant === "outline" && styles.buttonOutline,
        isGhost && styles.buttonGhost,
        (disabled || loading) && styles.buttonDisabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.parchment : colors.espresso} size="small" />
      ) : (
        <Text
          style={[
            styles.buttonText,
            isPrimary && styles.buttonPrimaryText,
            isGhost && styles.buttonGhostText,
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

export function EmptyState({
  title,
  body,
}: {
  title: string;
  body?: string;
}) {
  return (
    <Card style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>{title}</Text>
      {body ? <Text style={styles.emptyBody}>{body}</Text> : null}
    </Card>
  );
}

export const brandStyles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 30,
    fontWeight: "300",
    color: colors.espresso,
    letterSpacing: 0.2,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    color: colors.taupe,
  },
  value: {
    fontFamily: fonts.body,
    fontSize: 16,
    fontWeight: "400",
    color: colors.espresso,
  },
  meta: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
    color: colors.taupe,
  },
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.linen,
  },
  loading: {
    alignItems: "center",
    gap: 12,
    justifyContent: "center",
  },
  loadingLabel: {
    color: colors.taupe,
    fontFamily: fonts.body,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  brand: {
    gap: 2,
  },
  brandCentered: {
    alignItems: "center",
  },
  brandName: {
    color: colors.espresso,
    fontFamily: fonts.body,
    fontSize: 18,
    fontWeight: "500",
    letterSpacing: 7,
  },
  brandSub: {
    color: colors.taupeLight,
    fontFamily: fonts.body,
    fontSize: 9,
    letterSpacing: 4,
  },
  headerShell: {
    backgroundColor: colors.parchment,
    borderBottomColor: colors.hairline,
    borderBottomWidth: 1,
    paddingBottom: 18,
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 14,
    justifyContent: "space-between",
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  headerAction: {
    alignItems: "flex-end",
  },
  eyebrow: {
    color: colors.clayDark,
    fontFamily: fonts.body,
    fontSize: 10,
    fontWeight: "500",
    letterSpacing: 2.8,
  },
  pageTitle: {
    color: colors.espresso,
    fontFamily: fonts.display,
    fontSize: 34,
    fontWeight: "300",
    letterSpacing: 0.2,
  },
  pageSubtitle: {
    color: colors.espressoSoft,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
  },
  pageMeta: {
    color: colors.taupe,
    fontFamily: fonts.body,
    fontSize: 12,
  },
  card: {
    backgroundColor: colors.parchment,
    borderColor: colors.hairline,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: 18,
    ...shadow,
  },
  cardPressed: {
    borderColor: colors.hairlineStrong,
  },
  sectionTitle: {
    color: colors.clayDark,
    fontFamily: fonts.body,
    fontSize: 10,
    fontWeight: "500",
    letterSpacing: 2.6,
    marginTop: 8,
    textTransform: "uppercase",
  },
  fieldLabel: {
    color: colors.taupe,
    fontFamily: fonts.body,
    fontSize: 10,
    fontWeight: "500",
    letterSpacing: 2,
    marginBottom: 7,
    textTransform: "uppercase",
  },
  badge: {
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    fontFamily: fonts.body,
    fontSize: 9,
    fontWeight: "600",
    letterSpacing: 1.2,
  },
  pill: {
    borderColor: colors.hairlineStrong,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  pillActive: {
    backgroundColor: colors.espresso,
    borderColor: colors.espresso,
  },
  pillText: {
    color: colors.taupe,
    fontFamily: fonts.body,
    fontSize: 12,
  },
  pillTextActive: {
    color: colors.parchment,
  },
  button: {
    alignItems: "center",
    borderRadius: radius.pill,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  buttonPrimary: {
    backgroundColor: colors.espresso,
  },
  buttonOutline: {
    backgroundColor: "transparent",
    borderColor: colors.hairlineStrong,
    borderWidth: 1,
  },
  buttonGhost: {
    backgroundColor: "transparent",
    minHeight: 36,
    paddingHorizontal: 0,
  },
  buttonDisabled: {
    opacity: 0.58,
  },
  buttonText: {
    color: colors.espresso,
    fontFamily: fonts.body,
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 2.2,
  },
  buttonPrimaryText: {
    color: colors.parchment,
  },
  buttonGhostText: {
    color: colors.clayDark,
  },
  emptyCard: {
    alignItems: "center",
    marginTop: 20,
    paddingVertical: 30,
  },
  emptyTitle: {
    color: colors.espresso,
    fontFamily: fonts.display,
    fontSize: 22,
    fontWeight: "300",
  },
  emptyBody: {
    color: colors.taupe,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
    textAlign: "center",
  },
});
