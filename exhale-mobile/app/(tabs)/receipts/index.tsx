import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StyleSheet,
  ActivityIndicator,
  Image,
  Alert,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useCameraPermissions } from "expo-camera";
import { api } from "../../../lib/api";
import type { PendingReceipt, Retreat } from "../../../lib/types";
import { Button, Card, EmptyState, PageHeader, Pill, Screen } from "../../../lib/ui";
import { brandStyles } from "../../../lib/ui";
import { colors, fonts, radius } from "../../../lib/theme";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

const CATEGORIES = ["Accommodation", "Food & Drink", "Decor", "Marketing", "Transport", "Facilitator", "Admin", "Other"];

export default function ReceiptsScreen() {
  const router = useRouter();
  const [, requestCameraPermission] = useCameraPermissions();
  const [receipts, setReceipts] = useState<PendingReceipt[]>([]);
  const [retreats, setRetreats] = useState<Retreat[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [captureNotes, setCaptureNotes] = useState("");
  const [error, setError] = useState("");

  // Allocation modal
  const [activeReceipt, setActiveReceipt] = useState<PendingReceipt | null>(null);
  const [allocForm, setAllocForm] = useState({ description: "", amount: "", category: "", date: new Date().toISOString().split("T")[0], retreatId: "", notes: "" });
  const [allocating, setAllocating] = useState(false);

  const load = useCallback(async () => {
    try {
      const [receiptsData, retreatsData] = await Promise.all([
        api.receipts.list("UNREVIEWED") as Promise<{ receipts: PendingReceipt[] }>,
        api.retreats.list() as Promise<{ retreats: Retreat[] }>,
      ]);
      setReceipts(receiptsData.receipts);
      setRetreats(retreatsData.retreats);
      setError("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load receipts.");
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

  const captureReceipt = useCallback(async () => {
    const perm = await requestCameraPermission();
    if (!perm.granted) { Alert.alert("Permission required", "Camera access is needed to photograph receipts."); return; }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.85 });
    if (result.canceled || !result.assets[0]) return;
    setCapturing(true);
    try {
      await api.upload.receipt(result.assets[0].uri, captureNotes || undefined);
      setCaptureNotes("");
      await load();
      Alert.alert("Added to queue", "Receipt saved — review and allocate it below.");
    } catch (err: unknown) {
      Alert.alert("Upload failed", err instanceof Error ? err.message : "Could not upload receipt.");
    } finally {
      setCapturing(false);
    }
  }, [captureNotes, load]);

  const pickFromLibrary = useCallback(async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) { Alert.alert("Permission required", "Photo library access is needed."); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.85 });
    if (result.canceled || !result.assets[0]) return;
    setCapturing(true);
    try {
      await api.upload.receipt(result.assets[0].uri, captureNotes || undefined);
      setCaptureNotes("");
      await load();
    } catch (err: unknown) {
      Alert.alert("Upload failed", err instanceof Error ? err.message : "Could not upload receipt.");
    } finally {
      setCapturing(false);
    }
  }, [captureNotes, load]);

  const openAllocate = (receipt: PendingReceipt) => {
    setActiveReceipt(receipt);
    setAllocForm({ description: receipt.notes ?? "", amount: "", category: "", date: new Date().toISOString().split("T")[0], retreatId: "", notes: "" });
  };

  const allocate = async () => {
    if (!activeReceipt) return;
    if (!allocForm.description || !allocForm.amount) { Alert.alert("Required", "Description and amount are required."); return; }
    setAllocating(true);
    try {
      await api.receipts.allocate(activeReceipt.id, {
        description: allocForm.description,
        amount: Math.round(parseFloat(allocForm.amount) * 100),
        category: allocForm.category || null,
        date: allocForm.date,
        retreatId: allocForm.retreatId || null,
        notes: allocForm.notes || null,
      });
      setActiveReceipt(null);
      await load();
    } catch (err: unknown) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to allocate.");
    } finally {
      setAllocating(false);
    }
  };

  const dismiss = async (id: string) => {
    Alert.alert("Dismiss receipt?", "This will mark it as dismissed without creating an expense.", [
      { text: "Cancel", style: "cancel" },
      { text: "Dismiss", style: "destructive", onPress: async () => {
        await api.receipts.dismiss(id);
        await load();
      }},
    ]);
  };

  if (loading) {
    return (
      <Screen style={styles.center}>
        <ActivityIndicator color={colors.clay} />
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.clay} />}
      >
        <PageHeader
          title="Receipts"
          subtitle="Capture now, allocate when there is a quiet moment."
          meta={receipts.length > 0 ? `${receipts.length} pending` : "Queue is clear"}
        />

        <Card style={styles.captureCard}>
          <Text style={styles.captureTitle}>CAPTURE RECEIPT</Text>
          <TextInput
            style={styles.captureNotes}
            value={captureNotes}
            onChangeText={setCaptureNotes}
            placeholder="Optional note (vendor, occasion...)"
            placeholderTextColor="#C4B5A8"
          />
          <View style={styles.captureButtons}>
            <Button
              label="CAMERA"
              onPress={captureReceipt}
              disabled={capturing}
              loading={capturing}
              style={styles.captureBtn}
            />
            <Button
              label="LIBRARY"
              variant="outline"
              onPress={pickFromLibrary}
              disabled={capturing}
              style={styles.captureBtn}
            />
          </View>
        </Card>

        {error ? (
          <EmptyState title="Could not load receipts" body={error} />
        ) : receipts.length === 0 ? (
          <EmptyState title="Queue is clear" body="Capture a receipt above to add it to the review queue." />
        ) : (
          <View style={styles.queueGrid}>
            {receipts.map((receipt) => (
              <TouchableOpacity
                key={receipt.id}
                style={styles.receiptTouch}
                onPress={() => openAllocate(receipt)}
                activeOpacity={0.8}
              >
                <Card style={styles.receiptCard}>
                  <Image source={{ uri: receipt.imageUrl }} style={styles.receiptThumb} resizeMode="cover" />
                  <View style={styles.receiptCardBody}>
                    <Text style={styles.receiptDate}>{formatDate(receipt.uploadedAt)}</Text>
                    {receipt.notes && <Text style={styles.receiptNote} numberOfLines={2}>{receipt.notes}</Text>}
                    <Text style={styles.receiptAction}>Tap to allocate</Text>
                  </View>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Allocation bottom sheet (modal-style) */}
      {activeReceipt && (
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Allocate Expense</Text>
              <TouchableOpacity onPress={() => setActiveReceipt(null)}>
                <Text style={styles.modalClose}>×</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              <Image source={{ uri: activeReceipt.imageUrl }} style={styles.modalReceiptImage} resizeMode="contain" />

              <View style={styles.modalForm}>
                <View style={styles.field}>
                  <Text style={styles.label}>DESCRIPTION *</Text>
                  <TextInput style={styles.input} value={allocForm.description} onChangeText={(v) => setAllocForm((f) => ({ ...f, description: v }))} placeholder="What was this?" placeholderTextColor="#C4B5A8" />
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>AMOUNT (₪) *</Text>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <Text style={styles.ilsSymbol}>₪</Text>
                    <TextInput style={[styles.input, { flex: 1 }]} value={allocForm.amount} onChangeText={(v) => setAllocForm((f) => ({ ...f, amount: v }))} keyboardType="decimal-pad" placeholder="0.00" placeholderTextColor="#C4B5A8" />
                  </View>
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>CATEGORY</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
                    <View style={{ flexDirection: "row", gap: 8 }}>
                      {CATEGORIES.map((c) => (
                        <Pill
                          key={c}
                          onPress={() => setAllocForm((f) => ({ ...f, category: c === f.category ? "" : c }))}
                          active={allocForm.category === c}
                          label={c}
                        />
                      ))}
                    </View>
                  </ScrollView>
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>DATE</Text>
                  <TextInput style={styles.input} value={allocForm.date} onChangeText={(v) => setAllocForm((f) => ({ ...f, date: v }))} placeholder="YYYY-MM-DD" placeholderTextColor="#C4B5A8" />
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>RETREAT</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
                    <View style={{ flexDirection: "row", gap: 8 }}>
                      <Pill
                        onPress={() => setAllocForm((f) => ({ ...f, retreatId: "" }))}
                        active={!allocForm.retreatId}
                        label="General"
                      />
                      {retreats.map((r) => (
                        <Pill
                          key={r.id}
                          onPress={() => setAllocForm((f) => ({ ...f, retreatId: r.id === f.retreatId ? "" : r.id }))}
                          active={allocForm.retreatId === r.id}
                          label={r.title}
                        />
                      ))}
                    </View>
                  </ScrollView>
                </View>
              </View>

              <View style={styles.modalActions}>
                <Button
                  label="SAVE EXPENSE"
                  onPress={allocate}
                  disabled={allocating}
                  loading={allocating}
                />
                <Button
                  label="DISMISS RECEIPT"
                  variant="outline"
                  onPress={() => { setActiveReceipt(null); dismiss(activeReceipt.id); }}
                />
              </View>
            </ScrollView>
          </View>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { paddingBottom: 108, gap: 18 },
  captureCard: { gap: 12, marginHorizontal: 20 },
  captureTitle: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 10, fontWeight: "600", letterSpacing: 2.4 },
  captureNotes: { backgroundColor: colors.linen, borderRadius: radius.md, color: colors.espresso, fontFamily: fonts.body, fontSize: 14, paddingHorizontal: 13, paddingVertical: 11 },
  captureButtons: { flexDirection: "row", gap: 10 },
  captureBtn: { flex: 1 },
  queueGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, paddingHorizontal: 20 },
  receiptTouch: { width: "100%" },
  receiptCard: { overflow: "hidden", padding: 0, width: "100%" },
  receiptThumb: { width: "100%", aspectRatio: 3 / 4 },
  receiptCardBody: { padding: 12, gap: 4 },
  receiptDate: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 10, fontWeight: "600", letterSpacing: 1.2, textTransform: "uppercase" },
  receiptNote: { ...brandStyles.value, fontSize: 14 },
  receiptAction: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 11, marginTop: 2 },
  modalOverlay: { position: "absolute", inset: 0, backgroundColor: colors.overlay, justifyContent: "flex-end" },
  modal: { backgroundColor: colors.linen, borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: "90%", overflow: "hidden" },
  modalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 18, borderBottomWidth: 1, borderBottomColor: colors.hairline },
  modalTitle: { color: colors.espresso, fontFamily: fonts.display, fontSize: 26, fontWeight: "300" },
  modalClose: { fontSize: 26, color: colors.taupe, lineHeight: 28 },
  modalContent: { maxHeight: 600 },
  modalReceiptImage: { width: "100%", height: 190, backgroundColor: colors.mist },
  modalForm: { padding: 16, gap: 14 },
  modalActions: { padding: 16, gap: 10 },
  field: { backgroundColor: colors.parchment, borderColor: colors.hairline, borderRadius: radius.md, borderWidth: 1, padding: 13 },
  label: { color: colors.taupe, fontFamily: fonts.body, fontSize: 9, letterSpacing: 2.2, marginBottom: 4 },
  input: { color: colors.espresso, fontFamily: fonts.body, fontSize: 15, fontWeight: "300", paddingVertical: 4 },
  ilsSymbol: { color: colors.taupe, fontFamily: fonts.body, fontSize: 15 },
});
