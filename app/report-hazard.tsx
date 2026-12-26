
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

import { Screen, H, Card, Btn } from "../components/UI";
import { useApp } from "../context/AppContext";
import { C } from "../constants/theme";

const categories = [
  {
    id: "Pothole",
    title: "Pothole",
    icon: "warning-outline" as const,
  },
  {
    id: "Accident",
    title: "Accident",
    icon: "car-outline" as const,
  },
  {
    id: "Sharp turn",
    title: "Sharp turn",
    icon: "return-down-forward-outline" as const,
  },
  {
    id: "Damaged road",
    title: "Damaged road",
    icon: "construct-outline" as const,
  },
  {
    id: "Waterlogging",
    title: "Waterlogging",
    icon: "water-outline" as const,
  },
  {
    id: "Other",
    title: "Other",
    icon: "alert-circle-outline" as const,
  },
];

export default function ReportHazard() {
  const { addReport } = useApp();

  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("Current location (Demo)");
  const [photo, setPhoto] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const choosePhoto = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Please allow gallery access to select a hazard photo."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      setPhoto(result.assets[0].uri);
    }
  };

  const submitReport = () => {
    if (!category) {
      Alert.alert("Select a category", "Please select the road hazard type.");
      return;
    }

    if (!description.trim()) {
      Alert.alert(
        "Description required",
        "Please describe the road hazard."
      );
      return;
    }

    setSubmitting(true);

    const report = {
      id: `report-${Date.now()}`,
      category,
      description: description.trim(),
      location,
      photo,
      time: "Just now",
      status: "Submitted",
    };

    addReport(report);
    setSubmitting(false);

    Alert.alert(
      "Report submitted",
      "Thank you for helping improve road safety. Your demo report has been recorded.",
      [
        {
          text: "View alerts",
          onPress: () => router.push("/(tabs)/alerts"),
        },
        {
          text: "Done",
          onPress: () => router.replace("/(tabs)"),
        },
      ]
    );
  };

  return (
    <Screen contentStyle={styles.container}>
      <H
        title="Report Road Hazard"
        subtitle="Help make roads safer for everyone"
      />

      {/* Intro */}
      <View style={styles.infoBanner}>
        <View style={styles.infoIcon}>
          <Ionicons name="shield-checkmark" size={22} color={C.blue} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.infoTitle}>Your report matters</Text>
          <Text style={styles.infoDescription}>
            Report unsafe road conditions so other drivers can stay alert.
          </Text>
        </View>
      </View>

      {/* Category */}
      <Text style={styles.sectionTitle}>1. Select hazard type</Text>
      <View style={styles.categoryGrid}>
        {categories.map((item) => {
          const selected = category === item.id;

          return (
            <Pressable
              key={item.id}
              onPress={() => setCategory(item.id)}
              style={[
                styles.categoryCard,
                selected && styles.categorySelected,
              ]}
            >
              <View
                style={[
                  styles.categoryIcon,
                  selected && styles.categoryIconSelected,
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={23}
                  color={selected ? "#FFFFFF" : C.blue}
                />
              </View>

              <Text
                style={[
                  styles.categoryText,
                  selected && styles.categoryTextSelected,
                ]}
              >
                {item.title}
              </Text>

              {selected && (
                <Ionicons
                  name="checkmark-circle"
                  size={16}
                  color={C.blue}
                  style={styles.selectedCheck}
                />
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Description */}
      <Text style={styles.sectionTitle}>2. Describe the hazard</Text>
      <Card style={styles.inputCard}>
        <Text style={styles.inputLabel}>Additional details</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Describe what you observed on the road..."
          placeholderTextColor={C.muted}
          multiline
          textAlignVertical="top"
          maxLength={500}
          style={styles.descriptionInput}
        />

        <Text style={styles.characterCount}>
          {description.length}/500 characters
        </Text>
      </Card>

      {/* Location */}
      <Text style={styles.sectionTitle}>3. Hazard location</Text>
      <Card style={styles.locationCard}>
        <View style={styles.locationIcon}>
          <Ionicons name="location" size={22} color={C.blue} />
        </View>

        <View style={styles.locationInfo}>
          <Text style={styles.inputLabel}>Reported location</Text>
          <Text style={styles.locationValue}>{location}</Text>
          <Text style={styles.locationNote}>
            Sample location for demo submission
          </Text>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>4. Add a photo (optional)</Text>
      <Pressable
        onPress={choosePhoto}
        style={styles.photoBox}
      >
        <View style={styles.photoIcon}>
          <Ionicons name="camera-outline" size={25} color={C.blue} />
        </View>

        <Text style={styles.photoTitle}>
          {photo ? "Photo selected" : "Upload hazard photo"}
        </Text>

        <Text style={styles.photoSubtitle}>
          {photo
            ? "Tap to select a different image"
            : "Choose an image from your gallery"}
        </Text>
      </Pressable>

      {photo && (
        <View style={styles.photoPreview}>
          <Text style={styles.photoSelectedText}>
            Image attached successfully
          </Text>

          <Pressable onPress={() => setPhoto(null)}>
            <Ionicons name="close-circle" size={21} color={C.red} />
          </Pressable>
        </View>
      )}

      {/* Submit */}
      <Card style={styles.submitCard}>
        <View style={styles.submitInfo}>
          <Ionicons name="information-circle-outline" size={19} color={C.blue} />
          <Text style={styles.submitInfoText}>
            Please submit reports only for genuine road safety concerns.
          </Text>
        </View>

        <Btn
          title={submitting ? "Submitting..." : "Submit hazard report"}
          onPress={submitReport}
          disabled={submitting}
          icon="send"
        />
      </Card>

      <Text style={styles.demoNote}>
        Demo submission only. Reports are stored locally in app state and are
        not sent to a server.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 35,
  },
  infoBanner: {
    backgroundColor: C.paleBlue,
    borderRadius: 15,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
  },
  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "900",
  },
  infoDescription: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },
  sectionTitle: {
    color: C.navy,
    fontSize: 15,
    fontWeight: "900",
    marginTop: 23,
    marginBottom: 11,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  categoryCard: {
    width: "31.5%",
    minHeight: 105,
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
    padding: 9,
    position: "relative",
  },
  categorySelected: {
    borderColor: C.blue,
    backgroundColor: C.paleBlue,
    borderWidth: 1.5,
  },
  categoryIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  categoryIconSelected: {
    backgroundColor: C.blue,
  },
  categoryText: {
    color: C.text,
    fontSize: 10,
    fontWeight: "800",
    textAlign: "center",
  },
  categoryTextSelected: {
    color: C.blue,
  },
  selectedCheck: {
    position: "absolute",
    right: 6,
    top: 6,
  },
  inputCard: {
    padding: 14,
  },
  inputLabel: {
    color: C.navy,
    fontSize: 12,
    fontWeight: "800",
  },
  descriptionInput: {
    minHeight: 115,
    backgroundColor: C.bg,
    borderRadius: 11,
    padding: 12,
    marginTop: 10,
    color: C.text,
    fontSize: 12,
    lineHeight: 19,
  },
  characterCount: {
    color: C.muted,
    textAlign: "right",
    fontSize: 10,
    marginTop: 8,
  },
  locationCard: {
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  locationIcon: {
    height: 43,
    width: 43,
    borderRadius: 12,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  locationInfo: {
    flex: 1,
  },
  locationValue: {
    color: C.text,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 5,
  },
  locationNote: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },
  photoBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    padding: 23,
  },
  photoIcon: {
    height: 49,
    width: 49,
    borderRadius: 15,
    backgroundColor: C.paleBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  photoTitle: {
    color: C.navy,
    fontSize: 13,
    fontWeight: "900",
  },
  photoSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },
  photoPreview: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: C.paleGreen,
    padding: 12,
    borderRadius: 11,
    marginTop: 9,
  },
  photoSelectedText: {
    color: C.green,
    fontSize: 11,
    fontWeight: "800",
  },
  submitCard: {
    padding: 15,
    marginTop: 23,
  },
  submitInfo: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    marginBottom: 14,
  },
  submitInfoText: {
    flex: 1,
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
  },
  demoNote: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    marginTop: 16,
  },
});
