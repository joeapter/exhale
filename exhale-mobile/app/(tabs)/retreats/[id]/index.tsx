import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { api } from "../../../../lib/api";
import type { Retreat, Registration } from "../../../../lib/types";
import { Button, Card, EmptyState, LoadingState, Screen, SectionTitle, StatusBadge } from "../../../../lib/ui";
import { brandStyles } from "../../../../lib/ui";
import { colors, fonts, statusColors, tint } from "../../../../lib/theme";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function ils(agorot: number) {
  return `₪${(agorot / 100).toLocaleString("he-IL", { maximumFractionDigits: 0 })}`;
}

interface RetreatDetail extends Retreat {
  registrations: Registration[];
}

export default function RetreatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [retreat, setRetreat] = useState<RetreatDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!id) return;
    try {
      const data = await api.retreats.get(id) as { retreat: RetreatDetail };
      setRetreat(data.retreat);
      setError("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load retreat.");
    }
  }, [id]);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  if (loading) {
    return <LoadingState label="Loading retreat" />;
  }

  if (error || !retreat) {
    return (
      <Screen>
        <EmptyState title="Could not load retreat" body={error || "Retreat not found."} />
      </Screen>
    );
  }

  const confirmed = retreat.registrations.filter((r) => r.status === "CONFIRMED").length;
  const pending = retreat.registrations.filter((r) => r.status === "PENDING").length;
  const totalRevenue = retreat.registrations
    .filter((r) => ["PENDING", "CONFIRMED"].includes(r.status))
    .reduce((sum, r) => sum + (r.package?.fullPrice ?? 0), 0);

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.clay} />}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>Back to retreats</Text>
        </TouchableOpacity>

        <Card style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>RETREAT DOSSIER</Text>
              <Text style={styles.title}>{retreat.title}</Text>
            </View>
            <StatusBadge status={retreat.status} />
          </View>
          <Text style={styles.meta}>{formatDate(retreat.startDate)} to {formatDate(retreat.endDate)}</Text>
          <Text style={styles.meta}>{retreat.location}</Text>
        </Card>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{retreat._count?.registrations ?? 0}</Text>
            <Text style={styles.statLabel}>Total Guests</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{confirmed}</Text>
            <Text style={styles.statLabel}>Confirmed</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{pending}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{ils(totalRevenue)}</Text>
            <Text style={styles.statLabel}>Revenue</Text>
          </View>
        </View>

        <Button
          label="VIEW PROFITABILITY"
          onPress={() => router.push(`/(tabs)/retreats/${id}/profitability`)}
          style={styles.profiBtn}
        />

        <SectionTitle>Packages</SectionTitle>
        {retreat.packages.map((pkg) => (
          <Card key={pkg.id} style={styles.packageRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.pkgName}>{pkg.name}</Text>
              <Text style={styles.pkgMeta}>{pkg.capacity} spots · {pkg.available} available</Text>
            </View>
            <Text style={styles.pkgPrice}>{ils(pkg.fullPrice)}</Text>
          </Card>
        ))}

        <SectionTitle>Recent Registrations</SectionTitle>
        {retreat.registrations.slice(0, 10).map((reg) => (
          <TouchableOpacity
            key={reg.id}
            style={styles.regRow}
            onPress={() => router.push(`/(tabs)/registrations/${reg.id}`)}
            activeOpacity={0.7}
          >
            <Card style={styles.regRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.regName}>{reg.firstName} {reg.lastName}</Text>
                <Text style={styles.regPkg}>{reg.package?.name ?? "No package"}</Text>
              </View>
              <View style={styles.regRight}>
                <View style={[styles.miniBadge, { backgroundColor: tint(statusColors[reg.status] ?? colors.taupe) }]}>
                  <Text style={[styles.regStatus, { color: statusColors[reg.status] ?? colors.taupe }]}>
                    {reg.status}
                  </Text>
                </View>
                <Text style={styles.regAmount}>{ils(reg.package?.fullPrice ?? 0)}</Text>
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {retreat.registrations.length > 10 && (
          <TouchableOpacity
            onPress={() => router.push({ pathname: "/(tabs)/registrations", params: { retreatId: id } })}
          >
            <Text style={styles.viewAll}>View all {retreat.registrations.length} registrations</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 108, gap: 14 },
  backBtn: { alignSelf: "flex-start", marginBottom: 2 },
  backText: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 13, letterSpacing: 0.4 },
  heroCard: { gap: 6, overflow: "hidden" },
  heroTop: { alignItems: "flex-start", flexDirection: "row", gap: 12, justifyContent: "space-between" },
  eyebrow: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 10, fontWeight: "500", letterSpacing: 2.4 },
  title: { ...brandStyles.title, fontSize: 31, marginTop: 5 },
  meta: { ...brandStyles.meta },
  statsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  statBox: { backgroundColor: colors.parchment, borderColor: colors.hairline, borderRadius: 18, borderWidth: 1, flexGrow: 1, minWidth: "23%", padding: 10, alignItems: "center", gap: 4 },
  statValue: { color: colors.espresso, fontFamily: fonts.body, fontSize: 18, fontWeight: "600" },
  statLabel: { color: colors.taupe, fontFamily: fonts.body, fontSize: 9, letterSpacing: 1.2, textAlign: "center", textTransform: "uppercase" },
  profiBtn: { marginTop: 2 },
  packageRow: { flexDirection: "row", alignItems: "center", padding: 16 },
  pkgName: { ...brandStyles.value },
  pkgMeta: { ...brandStyles.meta },
  pkgPrice: { color: colors.espresso, fontFamily: fonts.display, fontSize: 21, fontWeight: "300" },
  regRow: { flexDirection: "row", alignItems: "center", padding: 15 },
  regName: { ...brandStyles.value },
  regPkg: { ...brandStyles.meta },
  regRight: { alignItems: "flex-end", gap: 2 },
  miniBadge: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 },
  regStatus: { fontFamily: fonts.body, fontSize: 9, letterSpacing: 1.2, fontWeight: "600" },
  regAmount: { ...brandStyles.meta },
  viewAll: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 13, textAlign: "center", marginTop: 12 },
});
