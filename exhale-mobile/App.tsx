import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "./lib/theme";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>EXHALE</Text>
      <Text style={styles.sub}>Admin app</Text>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.linen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    color: colors.espresso,
    fontFamily: fonts.body,
    fontSize: 18,
    fontWeight: "500",
    letterSpacing: 7,
  },
  sub: {
    color: colors.taupe,
    fontFamily: fonts.display,
    fontSize: 24,
    fontWeight: "300",
    marginTop: 8,
  },
});
