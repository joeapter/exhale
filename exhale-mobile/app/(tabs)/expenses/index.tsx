import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { api } from "../../../lib/api";
import type { Expense } from "../../../lib/types";
import { Button, Card, EmptyState, LoadingState, PageHeader, Screen } from "../../../lib/ui";
import { brandStyles } from "../../../lib/ui";
import { colors, fonts, radius } from "../../../lib/theme";

function ils(agorot: number) {
  return `₪${(agorot / 100).toLocaleString("he-IL", { maximumFractionDigits: 0 })}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function ExpensesScreen() {
  const router = useRouter();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api.expenses.list() as { expenses: Expense[] };
      setExpenses(data.expenses);
      setError("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load expenses.");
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

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  if (loading) {
    return <LoadingState label="Loading expenses" />;
  }

  return (
    <Screen>
      <PageHeader
        title="Expenses"
        subtitle="Every receipt and supplier cost, kept tidy."
        meta={`${ils(total)} total`}
        action={
          <Button
            label="ADD"
            style={styles.addBtn}
            onPress={() => router.push("/(tabs)/expenses/create")}
          />
        }
      />

      <ScrollView
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.clay} />}
      >
        {error ? (
          <EmptyState title="Could not load expenses" body={error} />
        ) : expenses.length === 0 ? (
          <EmptyState title="No expenses yet" body="Add a cost or allocate a receipt when the first one arrives." />
        ) : (
          expenses.map((expense) => (
            <Card key={expense.id} style={styles.row}>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.description}>{expense.description}</Text>
                <Text style={styles.meta}>
                  {expense.retreat?.title ?? "General"} · {expense.category ?? "Uncategorized"}
                </Text>
                <Text style={styles.date}>{formatDate(expense.date)}</Text>
                {expense.receipt && (
                  <View style={styles.receiptPill}>
                    <Text style={styles.receiptPillText}>Receipt attached</Text>
                  </View>
                )}
              </View>
              <Text style={styles.amount}>{ils(expense.amount)}</Text>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  addBtn: { minHeight: 40, paddingHorizontal: 18 },
  list: { gap: 12, padding: 16, paddingBottom: 108 },
  row: { flexDirection: "row", alignItems: "flex-start", gap: 14, padding: 16 },
  description: { ...brandStyles.value },
  meta: { ...brandStyles.meta },
  date: { ...brandStyles.meta, color: colors.clayDark },
  amount: { color: colors.espresso, fontFamily: fonts.display, fontSize: 22, fontWeight: "300", paddingTop: 2 },
  receiptPill: { backgroundColor: colors.mist, paddingHorizontal: 10, paddingVertical: 4, alignSelf: "flex-start", borderRadius: radius.pill, marginTop: 6 },
  receiptPillText: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 10, letterSpacing: 0.8 },
});
