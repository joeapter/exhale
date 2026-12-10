import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { api } from "../../../lib/api";
import type { Retreat } from "../../../lib/types";
import { Card, EmptyState, LoadingState, PageHeader, Screen, StatusBadge } from "../../../lib/ui";
import { brandStyles } from "../../../lib/ui";
import { colors, fonts } from "../../../lib/theme";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function ils(agorot: number) {
  return `₪${(agorot / 100).toLocaleString("he-IL", { maximumFractionDigits: 0 })}`;
}

export default function RetreatsScreen() {
  const router = useRouter();
  const [retreats, setRetreats] = useState<Retreat[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api.retreats.list() as { retreats: Retreat[] };
      setRetreats(data.retreats);
      setError("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load retreats.");
    }
  }, []);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  if (loading) {
    return <LoadingState label="Loading retreats" />;
  }

  return (
    <Screen>
      <PageHeader
        title="Retreats"
        subtitle="A calm overview of every EXHALE experience."
        meta={`${retreats.length} retreats`}
      />

      <ScrollView
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.clay} />}
      >
        {error ? (
          <EmptyState title="Could not load retreats" body={error} />
        ) : retreats.length === 0 ? (
          <EmptyState title="No retreats yet" body="Create a retreat on the web admin and it will appear here." />
        ) : (
          retreats.map((retreat) => (
            <TouchableOpacity
              key={retreat.id}
              onPress={() => router.push(`/(tabs)/retreats/${retreat.id}`)}
              activeOpacity={0.7}
            >
              <Card>
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleWrap}>
                    <Text style={styles.cardEyebrow}>{retreat.location}</Text>
                    <Text style={styles.cardTitle}>{retreat.title}</Text>
                  </View>
                  <StatusBadge status={retreat.status} />
                </View>
                <Text style={styles.cardDate}>{formatDate(retreat.startDate)} to {formatDate(retreat.endDate)}</Text>
                <View style={styles.cardFooter}>
                  <View style={styles.statBlock}>
                    <Text style={styles.cardStatValue}>{retreat._count?.registrations ?? 0}</Text>
                    <Text style={styles.cardStat}>Guests</Text>
                  </View>
                  <View style={styles.statBlock}>
                    <Text style={styles.cardStatValue}>{retreat.spotsRemaining}</Text>
                    <Text style={styles.cardStat}>Spots left</Text>
                  </View>
                  {retreat.packages.length > 0 && (
                    <View style={styles.statBlock}>
                      <Text style={styles.cardStatValue}>
                        {ils(Math.min(...retreat.packages.map((p) => p.fullPrice)))}
                      </Text>
                      <Text style={styles.cardStat}>From</Text>
                    </View>
                  )}
                </View>
              </Card>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 104, gap: 14 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 8 },
  cardTitleWrap: { flex: 1, gap: 3 },
  cardEyebrow: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 10, fontWeight: "500", letterSpacing: 2.2, textTransform: "uppercase" },
  cardTitle: { ...brandStyles.title, flex: 1, fontSize: 25 },
  cardDate: { ...brandStyles.meta, marginTop: 6 },
  cardFooter: { backgroundColor: colors.mist, borderRadius: 18, flexDirection: "row", gap: 10, justifyContent: "space-between", marginTop: 16, padding: 12 },
  statBlock: { flex: 1, gap: 2 },
  cardStatValue: { color: colors.espresso, fontFamily: fonts.body, fontSize: 15, fontWeight: "600" },
  cardStat: { color: colors.taupe, fontFamily: fonts.body, fontSize: 10, letterSpacing: 1.3, textTransform: "uppercase" },
});
