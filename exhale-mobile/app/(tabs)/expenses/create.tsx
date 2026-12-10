import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useCameraPermissions } from "expo-camera";
import { api } from "../../../lib/api";
import type { Retreat } from "../../../lib/types";
import { Button, Card, Pill, Screen, SectionTitle } from "../../../lib/ui";
import { brandStyles } from "../../../lib/ui";
import { colors, fonts, radius } from "../../../lib/theme";

const CATEGORIES = ["Accommodation", "Food & Drink", "Decor", "Marketing", "Transport", "Facilitator", "Admin", "Other"];

export default function CreateExpenseScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ receiptId?: string; receiptImageUri?: string; notes?: string }>();
  const [, requestCameraPermission] = useCameraPermissions();

  const [retreats, setRetreats] = useState<Retreat[]>([]);
  const [description, setDescription] = useState(params.notes ?? "");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [retreatId, setRetreatId] = useState("");
  const [notes, setNotes] = useState("");
  const [receiptId, setReceiptId] = useState(params.receiptId ?? "");
  const [receiptPreviewUri, setReceiptPreviewUri] = useState(params.receiptImageUri ?? "");
  const [uploadingReceipt, setUploadingReceipt] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.retreats.list().then((d) => {
      const data = d as { retreats: Retreat[] };
      setRetreats(data.retreats);
    }).catch(() => {});
  }, []);

  const pickFromLibrary = useCallback(async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) { Alert.alert("Permission required", "Photo library access is needed to attach receipts."); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.8 });
    if (result.canceled || !result.assets[0]) return;
    uploadReceipt(result.assets[0].uri);
  }, []);

  const takePhoto = useCallback(async () => {
    const perm = await requestCameraPermission();
    if (!perm.granted) { Alert.alert("Permission required", "Camera access is needed to photograph receipts."); return; }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (result.canceled || !result.assets[0]) return;
    uploadReceipt(result.assets[0].uri);
  }, []);

  const uploadReceipt = async (uri: string) => {
    setUploadingReceipt(true);
    setReceiptPreviewUri(uri);
    try {
      const data = await api.upload.receipt(uri, description || undefined) as { receipt: { id: string } };
      setReceiptId(data.receipt.id);
    } catch (err: unknown) {
      Alert.alert("Upload failed", err instanceof Error ? err.message : "Could not upload receipt.");
      setReceiptPreviewUri("");
    } finally {
      setUploadingReceipt(false);
    }
  };

  const submit = async () => {
    if (!description || !amount) { Alert.alert("Required", "Description and amount are required."); return; }
    setSubmitting(true);
    try {
      await api.expenses.create({
        description,
        amount: Math.round(parseFloat(amount) * 100),
        category: category || null,
        date,
        retreatId: retreatId || null,
        notes: notes || null,
        receiptId: receiptId || null,
      });
      router.back();
    } catch (err: unknown) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to save expense.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>Back to expenses</Text>
        </TouchableOpacity>

        <Card style={styles.heroCard}>
          <Text style={styles.eyebrow}>QUICK ENTRY</Text>
          <Text style={styles.title}>New Expense</Text>
          <Text style={styles.heroCopy}>Capture the cost once, attach the receipt, and keep the retreat books composed.</Text>
        </Card>

        <View style={styles.field}>
          <Text style={styles.label}>DESCRIPTION *</Text>
          <TextInput style={styles.input} value={description} onChangeText={setDescription} placeholder="What was this for?" placeholderTextColor="#C4B5A8" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>AMOUNT (₪) *</Text>
          <View style={styles.ilsRow}>
            <Text style={styles.ilsSymbol}>₪</Text>
            <TextInput style={[styles.input, { flex: 1 }]} value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="0.00" placeholderTextColor="#C4B5A8" />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>CATEGORY</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
            <View style={styles.categoryRow}>
              {CATEGORIES.map((c) => (
                <Pill
                  key={c}
                  onPress={() => setCategory(c === category ? "" : c)}
                  active={category === c}
                  label={c}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>DATE</Text>
          <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor="#C4B5A8" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>ALLOCATE TO RETREAT</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
            <View style={styles.categoryRow}>
              <Pill
                onPress={() => setRetreatId("")}
                active={!retreatId}
                label="General"
              />
              {retreats.map((r) => (
                <Pill
                  key={r.id}
                  onPress={() => setRetreatId(r.id === retreatId ? "" : r.id)}
                  active={retreatId === r.id}
                  label={r.title}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>NOTES</Text>
          <TextInput style={[styles.input, { minHeight: 60 }]} value={notes} onChangeText={setNotes} multiline placeholder="Optional..." placeholderTextColor="#C4B5A8" />
        </View>

        {/* Receipt */}
        <View style={styles.receiptSection}>
          <SectionTitle>Receipt</SectionTitle>
          {receiptPreviewUri ? (
            <View style={styles.receiptPreview}>
              <Image source={{ uri: receiptPreviewUri }} style={styles.receiptImage} resizeMode="cover" />
              {uploadingReceipt && (
                <View style={styles.uploadOverlay}>
                  <ActivityIndicator color="white" />
                  <Text style={styles.uploadOverlayText}>Uploading...</Text>
                </View>
              )}
              {!uploadingReceipt && receiptId && (
                <View style={styles.uploadDone}>
                  <Text style={styles.uploadDoneText}>Uploaded</Text>
                </View>
              )}
              <TouchableOpacity style={styles.removeReceipt} onPress={() => { setReceiptPreviewUri(""); setReceiptId(""); }}>
                <Text style={styles.removeReceiptText}>×</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.receiptButtons}>
              <Button label="TAKE PHOTO" variant="outline" style={styles.receiptBtn} onPress={takePhoto} />
              <Button label="LIBRARY" variant="outline" style={styles.receiptBtn} onPress={pickFromLibrary} />
            </View>
          )}
        </View>

        <Button
          label="SAVE EXPENSE"
          onPress={submit}
          disabled={submitting || uploadingReceipt}
          loading={submitting}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 108, gap: 16 },
  backBtn: { marginBottom: 4 },
  backText: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 13 },
  heroCard: { gap: 6 },
  eyebrow: { color: colors.clayDark, fontFamily: fonts.body, fontSize: 10, fontWeight: "500", letterSpacing: 2.4 },
  title: { ...brandStyles.title, fontSize: 32 },
  heroCopy: { ...brandStyles.body },
  field: { backgroundColor: colors.parchment, borderColor: colors.hairline, borderRadius: radius.md, borderWidth: 1, padding: 14 },
  label: { color: colors.taupe, fontFamily: fonts.body, fontSize: 9, letterSpacing: 2.3, marginBottom: 4 },
  input: { color: colors.espresso, fontFamily: fonts.body, fontSize: 15, fontWeight: "300", paddingVertical: 4 },
  ilsRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  ilsSymbol: { color: colors.taupe, fontFamily: fonts.body, fontSize: 15 },
  categoryRow: { flexDirection: "row", gap: 8, paddingBottom: 4 },
  receiptSection: { gap: 10 },
  receiptButtons: { flexDirection: "row", gap: 10 },
  receiptBtn: { flex: 1 },
  receiptPreview: { position: "relative", height: 220, backgroundColor: colors.mist, overflow: "hidden", borderRadius: radius.lg },
  receiptImage: { width: "100%", height: "100%" },
  uploadOverlay: { position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center", gap: 8 },
  uploadOverlayText: { color: colors.white, fontFamily: fonts.body, fontSize: 13 },
  uploadDone: { position: "absolute", bottom: 10, left: 10, backgroundColor: "rgba(90,122,90,0.92)", paddingHorizontal: 12, paddingVertical: 5, borderRadius: radius.pill },
  uploadDoneText: { color: colors.white, fontFamily: fonts.body, fontSize: 11, letterSpacing: 1 },
  removeReceipt: { position: "absolute", top: 8, right: 8, backgroundColor: "rgba(0,0,0,0.5)", width: 28, height: 28, borderRadius: 14, justifyContent: "center", alignItems: "center" },
  removeReceiptText: { color: colors.white, fontSize: 18, lineHeight: 20 },
});
