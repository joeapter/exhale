import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
  TextInput,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { api } from "../../../lib/api";
import type { Registration } from "../../../lib/types";
import { Card, EmptyState, LoadingState, PageHeader, Screen, StatusBadge } from "../../../lib/ui";
import { brandStyles } from "../../../lib/ui";
import { colors, fonts, radius } from "../../../lib/theme";

function ils(agorot: number) {
  return `₪${(agorot / 100).toLocaleString("he-IL", { maximumFractionDigits: 0 })}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default function RegistrationsScreen() {
  const router = useRouter();
  const { retreatId } = useLocalSearchParams<{ retreatId?: string }>();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api.registrations.list({ retreatId: retreatId ?? undefined }) as { registrations: Registration[] };
      setRegistrations(data.registrations);
      setError("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load guests.");
    }
  }, [retreatId]);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const filtered = registrations.filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      r.firstName.toLowerCase().includes(q) ||
      r.lastName.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return <LoadingState label="Loading guests" />;
  }

  return (
    <Screen>
      <PageHeader
        title="Guests"
        subtitle="Names, rooms, payments, and notes at a glance."
        meta={`${registrations.length} total`}
      />

      <View style={styles.searchWrap}>
        <TextInput
          style={styles.search}
          value={search}
          onChangeText={setSearch}
          placeholder="Search by name or email..."
          placeholderTextColor="#C4B5A8"
          autoCorrect={false}
          autoCapitalize="none"
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.clay} />}
      >
        {error ? (
          <EmptyState title="Could not load guests" body={error} />
        ) : filtered.length === 0 ? (
          <EmptyState title="No guests found" body="Try a different search or clear the retreat filter." />
        ) : (
          filtered.map((reg) => (
            <TouchableOpacity
              key={reg.id}
              onPress={() => router.push(`/(tabs)/registrations/${reg.id}`)}
              activeOpacity={0.7}
            >
              <Card style={styles.row}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.name}>{reg.firstName} {reg.lastName}</Text>
                  <Text style={styles.meta}>{reg.retreat?.title ?? "—"} · {reg.package?.name ?? "No package"}</Text>
                  <Text style={styles.meta}>{formatDate(reg.createdAt)}</Text>
                </View>
                <View style={{ alignItems: "flex-end", gap: 4 }}>
                  <StatusBadge status={reg.status} />
                  <Text style={styles.amount}>{ils(reg.package?.fullPrice ?? 0)}</Text>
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
  searchWrap: { backgroundColor: colors.parchment, borderBottomColor: colors.hairline, borderBottomWidth: 1, paddingHorizontal: 20, paddingVertical: 12 },
  search: { color: colors.espresso, fontFamily: fonts.body, fontSize: 15, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: colors.linen, borderRadius: radius.pill },
  list: { gap: 12, padding: 16, paddingBottom: 108 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16 },
  name: { ...brandStyles.value },
  meta: { ...brandStyles.meta },
  amount: { color: colors.taupe, fontFamily: fonts.display, fontSize: 19, fontWeight: "300" },
});
