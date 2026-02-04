import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatDate } from "../utils/dateUtils";

const DewormingScreen = ({ route }) => {
  const { pet } = route.params;

  const dob = new Date(pet.dob);
  const today = new Date();

  const ageInMonths =
    (today.getFullYear() - dob.getFullYear()) * 12 +
    (today.getMonth() - dob.getMonth());

  const frequency =
    ageInMonths < 3 ? "Every 15 days" : "Every 3 months";

  const nextDate = new Date(today);
  nextDate.setDate(
    today.getDate() + (ageInMonths < 3 ? 15 : 90)
  );

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>Deworming Schedule</Text>
      <Text style={styles.petName}>{pet.name}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Frequency</Text>
        <Text style={styles.value}>{frequency}</Text>

        <Text style={styles.label}>Next Due Date</Text>
        <Text style={styles.date}>{formatDate(nextDate)}</Text>
      </View>
    </SafeAreaView>
  );
};

export default DewormingScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0B0F14",
    padding: 16,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },

  petName: {
    color: "#9CA3AF",
    marginTop: 4,
    marginBottom: 16,
  },

  card: {
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 20,
  },

  label: {
    color: "#9CA3AF",
    marginTop: 12,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },

  date: {
    color: "#60A5FA",
    marginTop: 6,
    fontSize: 15,
    fontWeight: "600",
  },
});
