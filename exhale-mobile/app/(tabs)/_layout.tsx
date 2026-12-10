import { Tabs } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { colors, fonts, radius, shadow } from "../../lib/theme";

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  return (
    <View style={styles.tabItem}>
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{label}</Text>
      {focused && <View style={styles.tabDot} />}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.espresso,
        tabBarInactiveTintColor: colors.taupe,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="retreats"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="RETREATS" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="registrations"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="GUESTS" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="EXPENSES" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="receipts"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="RECEIPTS" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.parchment,
    borderColor: colors.hairline,
    borderRadius: radius.lg,
    borderTopColor: colors.hairline,
    borderTopWidth: 1,
    bottom: 12,
    height: 70,
    left: 14,
    paddingBottom: 9,
    paddingTop: 8,
    position: "absolute",
    right: 14,
    ...shadow,
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 4,
  },
  tabLabel: {
    fontFamily: fonts.body,
    fontSize: 9,
    fontWeight: "500",
    letterSpacing: 1.6,
    color: colors.taupe,
  },
  tabLabelActive: {
    color: colors.espresso,
    fontWeight: "600",
  },
  tabDot: {
    width: 18,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.clay,
    marginTop: 5,
  },
});
