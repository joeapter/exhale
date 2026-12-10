import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { api } from "../../../../lib/api";
import type { Profitability, RetreatBudget } from "../../../../lib/types";
import { Button, Card, EmptyState, LoadingState, Screen, SectionTitle } from "../../../../lib/ui";
import { brandStyles } from "../../../../lib/ui";
import { colors, fonts, radius } from "../../../../lib/theme";

function ils(agorot: number) {
  return `₪${(agorot / 100).toLocaleString("he-IL", { maximumFractionDigits: 0 })}`;
}

const PROFIT_COLOR = (n: number) => (n >= 0 ? colors.sage : colors.rose);

export default function ProfitabilityScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [budget, setBudget] = useState<RetreatBudget | null>(null);
  const [profitability, setProfitability] = useState<Profitability | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  // Form fields (all in ILS, stored in whole shekels for input UX)
  const [hotelBuyout, setHotelBuyout] = useState("0");
  const [foodBudget, setFoodBudget] = useState("0");
  const [decorBudget, setDecorBudget] = useState("0");
  const [miscBudget, setMiscBudget] = useState("0");
  const [notes, setNotes] = useState("");
  const [facilitators, setFacilitators] = useState<{ name: string; cost: string }[]>([{ name: "", cost: "" }]);

  const loadData = useCallback(async () => {
    if (!id) return;
    try {
      const [budgetData, profData] = await Promise.all([
        api.retreats.getBudget(id) as Promise<{ budget: RetreatBudget | null }>,
        api.retreats.getProfitability(id) as Promise<{ profitability: Profitability }>,
      ]);
      if (budgetData.budget) {
        const b = budgetData.budget;
        setBudget(b);
        setHotelBuyout(String(b.hotelBuyout / 100));
        setFoodBudget(String(b.foodBudget / 100));
        setDecorBudget(String(b.decorBudget / 100));
        setMiscBudget(String(b.miscBudget / 100));
        setNotes(b.notes ?? "");
        setFacilitators(
          b.facilitatorCosts.length > 0
            ? b.facilitatorCosts.map((f) => ({ name: f.name, cost: String(f.cost / 100) }))
            : [{ name: "", cost: "" }]
        );
      }
      setProfitability(profData.profitability);
      setLoadError("");
    } catch (err: unknown) {
      setLoadError(err instanceof Error ? err.message : "Failed to load profitability.");
    }
  }, [id]);

  useEffect(() => {
    loadData().finally(() => setLoading(false));
  }, [loadData]);

  const saveBudget = async () => {
    if (!id) return;
    setSaving(true);
    try {
      await api.retreats.saveBudget(id, {
        hotelBuyout: Math.round(parseFloat(hotelBuyout || "0") * 100),
        foodBudget: Math.round(parseFloat(foodBudget || "0") * 100),
        decorBudget: Math.round(parseFloat(decorBudget || "0") * 100),
        miscBudget: Math.round(parseFloat(miscBudget || "0") * 100),
        notes: notes || null,
        facilitatorCosts: facilitators
          .filter((f) => f.name.trim())
          .map((f) => ({ name: f.name, cost: Math.round(parseFloat(f.cost || "0") * 100) })),
      });
      // Refresh profitability
      const profData = await api.retreats.getProfitability(id) as { profitability: Profitability };
      setProfitability(profData.profitability);
      Alert.alert("Saved", "Budget saved successfully.");
    } catch (err: unknown) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  const addFacilitator = () => setFacilitators((f) => [...f, { name: "", cost: "" }]);
  const removeFacilitator = (i: number) => setFacilitators((f) => f.filter((_, idx) => idx !== i));
  const updateFacilitator = (i: number, field: "name" | "cost", value: string) =>
    setFacilitators((f) => f.map((item, idx) => (idx === i ? { ...item, [field]: value } : item)));

  if (loading) {
    return <LoadingState label="Loading profitability" />;
  }

  if (loadError) {
    return (
      <Screen>
        <EmptyState title="Could not load profitability" body={loadError} />
      </Screen>
    );
  }

  const totalFixed =
    Math.round(parseFloat(hotelBuyout || "0") * 100) +
    Math.round(parseFloat(foodBudget || "0") * 100) +
    Math.round(parseFloat(decorBudget || "0") * 100) +
    Math.round(parseFloat(miscBudget || "0") * 100) +
    facilitators.filter((f) => f.name.trim()).reduce((s, f) => s + Math.round(parseFloat(f.cost || "0") * 100), 0);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>Back to retreat</Text>
        </TouchableOpacity>

        <Card style={styles.heroCard}>
          <Text style={styles.eyebrow}>RETREAT FINANCE</Text>
          <Text style={styles.title}>Profitability</Text>
          <Text style={styles.heroCopy}>
            Plan fixed costs, track actual spend, and keep the retreat numbers as
            composed as the guest experience.
          </Text>
        </Card>

        {/* Budget Inputs */}
        <SectionTitle>Fixed Budget</SectionTitle>

        {[
          { label: "Hotel Buyout", value: hotelBuyout, set: setHotelBuyout },
          { label: "Food Costs", value: foodBudget, set: setFoodBudget },
          { label: "Decor Budget", value: decorBudget, set: setDecorBudget },
          { label: "Miscellaneous", value: miscBudget, set: setMiscBudget },
        ].map((field) => (
          <View key={field.label} style={styles.field}>
            <Text style={styles.label}>{field.label.toUpperCase()}</Text>
            <View style={styles.ilsInput}>
              <Text style={styles.ilsSymbol}>₪</Text>
              <TextInput
                style={styles.input}
                value={field.value}
                onChangeText={field.set}
                keyboardType="decimal-pad"
                placeholder="0"
                placeholderTextColor="#C4B5A8"
              />
            </View>
          </View>
        ))}

        {/* Facilitators */}
        <SectionTitle>Facilitators</SectionTitle>
        {facilitators.map((f, i) => (
          <View key={i} style={styles.facilitatorRow}>
            <TextInput
              style={[styles.input, styles.facilNameInput]}
              value={f.name}
              onChangeText={(v) => updateFacilitator(i, "name", v)}
              placeholder="Name"
              placeholderTextColor="#C4B5A8"
            />
            <View style={styles.ilsInput}>
              <Text style={styles.ilsSymbol}>₪</Text>
              <TextInput
                style={[styles.input, { width: 80 }]}
                value={f.cost}
                onChangeText={(v) => updateFacilitator(i, "cost", v)}
                keyboardType="decimal-pad"
                placeholder="0"
                placeholderTextColor="#C4B5A8"
              />
            </View>
            {facilitators.length > 1 && (
              <TouchableOpacity onPress={() => removeFacilitator(i)} style={styles.removeBtn}>
                <Text style={styles.removeBtnText}>×</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity onPress={addFacilitator} style={styles.addBtn}>
          <Text style={styles.addBtnText}>ADD FACILITATOR</Text>
        </TouchableOpacity>

        {/* Notes */}
        <View style={[styles.field, { marginTop: 8 }]}>
          <Text style={styles.label}>NOTES</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={notes}
            onChangeText={setNotes}
            multiline
            placeholder="Additional notes..."
            placeholderTextColor="#C4B5A8"
          />
        </View>

        {/* Total fixed cost preview */}
        <Card style={styles.totalBox}>
          <Text style={styles.totalLabel}>ESTIMATED TOTAL COSTS</Text>
          <Text style={styles.totalValue}>{ils(totalFixed)}</Text>
        </Card>

        <Button
          label="SAVE BUDGET"
          onPress={saveBudget}
          disabled={saving}
          loading={saving}
        />

        {/* Profitability Analysis */}
        {profitability && (
          <>
            <SectionTitle style={{ marginTop: 24 }}>Profitability Analysis</SectionTitle>

            {/* Break-even callout */}
            {profitability.overallBreakEven !== null && (
              <Card style={styles.breakEvenBox}>
                <Text style={styles.breakEvenLabel}>BREAK-EVEN POINT</Text>
                <Text style={styles.breakEvenValue}>{profitability.overallBreakEven} registrations</Text>
                <Text style={styles.breakEvenSub}>
                  {profitability.confirmedRegistrations} confirmed · {profitability.totalCapacity} capacity
                </Text>
                {profitability.confirmedRegistrations >= profitability.overallBreakEven ? (
                  <Text style={[styles.breakEvenStatus, { color: colors.sage }]}>Break-even reached</Text>
                ) : (
                  <Text style={[styles.breakEvenStatus, { color: colors.candle }]}>
                    {profitability.overallBreakEven - profitability.confirmedRegistrations} more needed to break even
                  </Text>
                )}
              </Card>
            )}

            {/* Revenue / Profit grid */}
            <View style={styles.statsGrid}>
              {[
                { label: "Fixed Budget", value: profitability.fixedCosts },
                { label: "Actual Expenses", value: profitability.actualExpenses },
                { label: "Confirmed Revenue", value: profitability.confirmedRevenue },
                { label: "Full Revenue (sold out)", value: profitability.fullRevenue },
                { label: "Current P/L", value: profitability.currentProfit, highlight: true },
                { label: "Projected P/L", value: profitability.projectedProfit, highlight: true },
              ].map((item) => (
                <Card key={item.label} style={styles.statBox}>
                  <Text style={styles.statLabel2}>{item.label}</Text>
                  <Text style={[styles.statValue2, item.highlight && { color: PROFIT_COLOR(item.value) }]}>
                    {ils(item.value)}
                  </Text>
                </Card>
              ))}
            </View>

            {/* Package breakdown */}
            {profitability.packageBreakdown.map((pkg) => (
              <Card key={pkg.id} style={styles.pkgRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.pkgName}>{pkg.name}</Text>
                  <Text style={styles.pkgSub}>{ils(pkg.fullPrice)}/person · {pkg.registered}/{pkg.capacity} booked</Text>
                </View>
                {pkg.breakEvenCount !== null && (
                  <View style={styles.pkgBreakEven}>
                    <Text style={styles.pkgBreakEvenLabel}>BREAK-EVEN</Text>
                    <Text style={styles.pkgBreakEvenValue}>{pkg.breakEvenCount}</Text>
                  </View>
                )}
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 108, gap: 12 },
  backBtn: { marginBottom: 4 },
  backText: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 13 },
  heroCard: { gap: 6 },
  eyebrow: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 10, fontWeight: "500", letterSpacing: 2.4 },
  title: { ...brandStyles.title, fontSize: 32 },
  heroCopy: { ...brandStyles.body },
  field: { backgroundColor: colors.parchment, borderColor: colors.hairline, borderRadius: radius.md, borderWidth: 1, padding: 14 },
  label: { color: colors.taupe, fontFamily: fonts.body, fontSize: 9, letterSpacing: 2.2, marginBottom: 4 },
  ilsInput: { flexDirection: "row", alignItems: "center", gap: 4 },
  ilsSymbol: { color: colors.taupe, fontFamily: fonts.body, fontSize: 15 },
  input: { color: colors.espresso, flex: 1, fontFamily: fonts.body, fontSize: 15, fontWeight: "300", paddingVertical: 4 },
  textArea: { minHeight: 60, textAlignVertical: "top" },
  facilitatorRow: { alignItems: "center", backgroundColor: colors.parchment, borderColor: colors.hairline, borderRadius: radius.md, borderWidth: 1, flexDirection: "row", gap: 8, padding: 12 },
  facilNameInput: { flex: 1 },
  removeBtn: { padding: 4 },
  removeBtnText: { fontSize: 18, color: colors.taupe, lineHeight: 20 },
  addBtn: { alignSelf: "flex-start" },
  addBtnText: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 10, fontWeight: "600", letterSpacing: 2 },
  totalBox: { backgroundColor: colors.mist, marginTop: 8 },
  totalLabel: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 9, letterSpacing: 2.5, marginBottom: 4 },
  totalValue: { color: colors.espresso, fontFamily: fonts.display, fontSize: 30, fontWeight: "300" },
  breakEvenBox: { backgroundColor: colors.mist, gap: 6 },
  breakEvenLabel: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 9, letterSpacing: 2.5 },
  breakEvenValue: { color: colors.espresso, fontFamily: fonts.display, fontSize: 28, fontWeight: "300" },
  breakEvenSub: { ...brandStyles.meta },
  breakEvenStatus: { fontFamily: fonts.body, fontSize: 13, fontWeight: "600" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  statBox: { width: "48%", gap: 4, padding: 14 },
  statLabel2: { color: colors.taupe, fontFamily: fonts.body, fontSize: 9, letterSpacing: 1.3, textTransform: "uppercase" },
  statValue2: { color: colors.espresso, fontFamily: fonts.display, fontSize: 23, fontWeight: "300" },
  pkgRow: { flexDirection: "row", alignItems: "center", padding: 14 },
  pkgName: { ...brandStyles.value },
  pkgSub: { ...brandStyles.meta },
  pkgBreakEven: { alignItems: "center" },
  pkgBreakEvenLabel: { color: colors.taupe, fontFamily: fonts.body, fontSize: 9, letterSpacing: 1.3 },
  pkgBreakEvenValue: { color: colors.espresso, fontFamily: fonts.display, fontSize: 23, fontWeight: "300" },
});
