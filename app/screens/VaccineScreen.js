import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { dogVaccines } from "../data/dogVaccines";
import { addWeeksToDate, formatDate, getStatus } from "../utils/dateUtils";

const VaccineScreen = ({ route }) => {
  const { pet } = route.params; // pet object from dashboard

  const vaccines = dogVaccines.map((v) => {
    const dueDate = addWeeksToDate(pet.dob, v.weeks);
    return {
      name: v.name,
      date: dueDate,
      status: getStatus(dueDate),
    };
  });

  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.title}>Vaccination Schedule</Text>
      <Text style={styles.petName}>{pet.name}</Text>

      <FlatList
        data={vaccines}
        keyExtractor={(item) => item.name}
        contentContainerStyle={{ paddingTop: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.vaccineName}>{item.name}</Text>
              <Text style={styles.date}>{formatDate(item.date)}</Text>
            </View>

            <Text
              style={[
                styles.status,
                item.status === "Overdue"
                  ? styles.overdue
                  : styles.upcoming,
              ]}
            >
              {item.status}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default VaccineScreen;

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
  },

  card: {
    backgroundColor: "#111827",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  vaccineName: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  date: {
    color: "#9CA3AF",
    marginTop: 4,
  },

  status: {
    fontWeight: "600",
  },

  overdue: {
    color: "#EF4444",
  },

  upcoming: {
    color: "#22C55E",
  },
});
