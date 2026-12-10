import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { useAuth } from "../../lib/auth-context";
import { BrandMark, Button } from "../../lib/ui";
import { colors, fonts, radius, shadow } from "../../lib/theme";

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!email || !password) { setError("Email and password are required."); return; }
    setLoading(true);
    setError("");
    try {
      await login(email.trim().toLowerCase(), password);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.inner}>
        <View style={styles.topGlow} />
        <View style={styles.brandWrap}>
          <BrandMark centered />
          <Text style={styles.kicker}>Retreat operations</Text>
        </View>

        <View style={styles.panel}>
          <Text style={styles.heading}>Welcome back.</Text>
          <Text style={styles.copy}>
            A quiet command center for guests, receipts, retreats, and the
            details that keep EXHALE feeling effortless.
          </Text>
          <View style={styles.field}>
            <Text style={styles.label}>EMAIL</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              placeholder="you@example.com"
              placeholderTextColor="#C4B5A8"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>PASSWORD</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="current-password"
              placeholder="••••••••"
              placeholderTextColor="#C4B5A8"
              onSubmitEditing={handleLogin}
              returnKeyType="go"
            />
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Button
            label="SIGN IN"
            onPress={handleLogin}
            disabled={loading}
            loading={loading}
            style={styles.button}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.linen,
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    overflow: "hidden",
    paddingHorizontal: 24,
  },
  topGlow: {
    backgroundColor: "rgba(184, 144, 128, 0.18)",
    borderRadius: 160,
    height: 260,
    position: "absolute",
    right: -100,
    top: -90,
    width: 260,
  },
  brandWrap: {
    alignItems: "center",
    marginBottom: 34,
  },
  kicker: {
    color: colors.clayDark,
    fontFamily: fonts.display,
    fontSize: 25,
    fontWeight: "300",
    marginTop: 14,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: 35,
    fontWeight: "300",
    color: colors.espresso,
    marginBottom: 8,
  },
  copy: {
    color: colors.taupe,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 24,
  },
  panel: {
    backgroundColor: colors.parchment,
    borderColor: colors.hairline,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 24,
    padding: 24,
    ...shadow,
  },
  field: {
    borderBottomWidth: 1,
    borderBottomColor: colors.hairlineStrong,
    paddingBottom: 4,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 10,
    letterSpacing: 3,
    color: colors.taupe,
    marginBottom: 6,
  },
  input: {
    fontFamily: fonts.body,
    fontSize: 16,
    fontWeight: "300",
    color: colors.espresso,
    paddingVertical: 6,
  },
  error: {
    backgroundColor: "rgba(184, 95, 80, 0.08)",
    borderColor: "rgba(184, 95, 80, 0.2)",
    borderRadius: radius.md,
    borderWidth: 1,
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.rose,
    padding: 12,
    textAlign: "center",
  },
  button: {
    marginTop: 8,
  },
});
