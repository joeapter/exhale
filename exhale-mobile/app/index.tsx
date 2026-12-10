import { Redirect } from "expo-router";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useAuth } from "../lib/auth-context";

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.splash}>
        <Text style={styles.word}>EXHALE</Text>
        <ActivityIndicator color="#B49080" style={{ marginTop: 48 }} />
      </View>
    );
  }

  return <Redirect href={user ? "/(tabs)/retreats" : "/(auth)/login"} />;
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: "#F5EDE3",
    justifyContent: "center",
    alignItems: "center",
  },
  word: {
    fontFamily: "System",
    fontSize: 42,
    fontWeight: "300",
    letterSpacing: 16,
    color: "#3D2E22",
  },
});
