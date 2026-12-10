import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
  Linking,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { api } from "../../../../lib/api";
import type { Registration } from "../../../../lib/types";
import { Card, EmptyState, LoadingState, Screen, SectionTitle, StatusBadge } from "../../../../lib/ui";
import { brandStyles } from "../../../../lib/ui";
import { colors, fonts } from "../../../../lib/theme";

interface PaymentRow {
  id: string;
  amount: number;
  status: string;
  kind?: string;
  paidAt: string | null;
  method: string;
}

interface RegistrationDetail extends Registration {
  payments: PaymentRow[];
  room: { id: string; name: string } | null;
  retreat: { id: string; title: string; startDate: string; endDate: string; location: string };
}

function ils(agorot: number) {
  return `₪${(agorot / 100).toLocaleString("he-IL", { maximumFractionDigits: 0 })}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function RegistrationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [reg, setReg] = useState<RegistrationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!id) return;
    try {
      const data = await api.registrations.get(id) as { registration: RegistrationDetail };
      setReg(data.registration);
      setError("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load guest.");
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
    return <LoadingState label="Loading guest" />;
  }

  if (error || !reg) {
    return (
      <Screen>
        <EmptyState title="Could not load guest" body={error || "Guest not found."} />
      </Screen>
    );
  }

  const balance = reg.amountDue - reg.amountPaid;

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.clay} />}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>Back to guests</Text>
        </TouchableOpacity>

        <Card style={styles.heroCard}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{reg.firstName} {reg.lastName}</Text>
            <StatusBadge status={reg.status} />
          </View>

          <TouchableOpacity onPress={() => Linking.openURL(`mailto:${reg.email}`)}>
            <Text style={styles.email}>{reg.email}</Text>
          </TouchableOpacity>
          {reg.phone && (
            <TouchableOpacity onPress={() => Linking.openURL(`tel:${reg.phone}`)}>
              <Text style={styles.phone}>{reg.phone}</Text>
            </TouchableOpacity>
          )}
        </Card>

        {reg.retreat && (
          <Card style={styles.section}>
            <SectionTitle>Retreat</SectionTitle>
            <Text style={styles.value}>{reg.retreat.title}</Text>
            <Text style={styles.meta}>{formatDate(reg.retreat.startDate)} to {formatDate(reg.retreat.endDate)}</Text>
            <Text style={styles.meta}>{reg.retreat.location}</Text>
          </Card>
        )}

        {reg.package && (
          <Card style={styles.section}>
            <SectionTitle>Package</SectionTitle>
            <View style={styles.row}>
              <Text style={styles.value}>{reg.package.name}</Text>
              <Text style={styles.value}>{ils(reg.package.fullPrice)}</Text>
            </View>
          </Card>
        )}

        <Card style={styles.section}>
          <SectionTitle>Payment</SectionTitle>
          <View style={styles.payGrid}>
            <View style={styles.payCell}>
              <Text style={styles.payCellLabel}>DUE</Text>
              <Text style={styles.payCellValue}>{ils(reg.amountDue)}</Text>
            </View>
            <View style={styles.payCell}>
              <Text style={styles.payCellLabel}>PAID</Text>
              <Text style={[styles.payCellValue, { color: colors.sage }]}>{ils(reg.amountPaid)}</Text>
            </View>
            <View style={styles.payCell}>
              <Text style={styles.payCellLabel}>BALANCE</Text>
              <Text style={[styles.payCellValue, { color: balance > 0 ? colors.candle : colors.sage }]}>{ils(balance)}</Text>
            </View>
          </View>
        </Card>

        {(reg.dietaryNeeds || reg.healthNotes) && (
          <Card style={styles.section}>
            <SectionTitle>Notes</SectionTitle>
            {reg.dietaryNeeds && <Text style={styles.value}>Dietary: {reg.dietaryNeeds}</Text>}
            {reg.healthNotes && <Text style={styles.value}>Health: {reg.healthNotes}</Text>}
          </Card>
        )}

        {reg.emergencyName && (
          <Card style={styles.section}>
            <SectionTitle>Emergency Contact</SectionTitle>
            <Text style={styles.value}>{reg.emergencyName}</Text>
            {reg.emergencyPhone && <Text style={styles.meta}>{reg.emergencyPhone}{reg.emergencyRel ? ` · ${reg.emergencyRel}` : ""}</Text>}
          </Card>
        )}

        {reg.room && (
          <Card style={styles.section}>
            <SectionTitle>Room</SectionTitle>
            <Text style={styles.value}>{reg.room.name}</Text>
          </Card>
        )}

        {reg.payments.length > 0 && (
          <Card style={styles.section}>
            <SectionTitle>Payment History</SectionTitle>
            {reg.payments.map((p) => (
              <View key={p.id} style={styles.paymentRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.value}>{p.method}{p.kind ? ` · ${p.kind}` : ""}</Text>
                  {p.paidAt && <Text style={styles.meta}>{formatDate(p.paidAt)}</Text>}
                </View>
                <Text style={[styles.value, { color: p.status === "PAID" ? colors.sage : colors.taupe }]}>{ils(p.amount)}</Text>
              </View>
            ))}
          </Card>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 108, gap: 12 },
  backBtn: { marginBottom: 4 },
  backText: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 13 },
  heroCard: { gap: 7 },
  nameRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  name: { ...brandStyles.title, flex: 1, fontSize: 30 },
  email: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 14, textDecorationLine: "underline" },
  phone: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 14, textDecorationLine: "underline" },
  section: { gap: 5, padding: 16 },
  value: { ...brandStyles.value },
  meta: { ...brandStyles.meta },
  row: { flexDirection: "row", justifyContent: "space-between" },
  payGrid: { flexDirection: "row", gap: 8 },
  payCell: { flex: 1, backgroundColor: colors.mist, borderRadius: 16, padding: 10, gap: 4 },
  payCellLabel: { color: colors.taupe, fontFamily: fonts.body, fontSize: 9, letterSpacing: 1.7 },
  payCellValue: { color: colors.espresso, fontFamily: fonts.display, fontSize: 21, fontWeight: "300" },
  paymentRow: { flexDirection: "row", alignItems: "center", paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: colors.hairline },
});
