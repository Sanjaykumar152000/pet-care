import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { dogVaccines } from "../data/dogVaccines";
import { addWeeksToDate, formatDate } from "../utils/dateUtils";
import { useNavigation } from "expo-router";

const API_URL =
  "https://script.google.com/macros/s/AKfycbzHl39C5vf8XqkI16fuy0yrM9nfLQ1EaQJyX2smrHWfOQlexle9iXY5wZshqRRiFwOK/exec";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1558788353-f76d92427f16";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.78;

const DashboardScreen = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
const navigation = useNavigation();
  useEffect(() => {
    fetchPets();
  }, []);

  /* ================= FETCH PETS ================= */
  const fetchPets = async () => {
    try {
      const res = await fetch(`${API_URL}?sheet=Pets`);
      const data = await res.json();

      const formatted = data.slice(1).map((row) => ({
        petId: row[0],
        name: row[1],
        type: row[2],
        breed: row[3],
        dob: row[4],
        photo: row[5] || null,
      }));

      setPets(formatted);
    } catch (error) {
      console.log("Error fetching pets", error);
    } finally {
      setLoading(false);
    }
  };

  /* ================= UPCOMING REMINDERS ================= */
  const reminders = pets
    .map((pet) => {
      for (let v of dogVaccines) {
        const due = addWeeksToDate(pet.dob, v.weeks);
        if (due >= new Date()) {
          return {
            title: v.name,
            pet: pet.name,
            date: due,
          };
        }
      }
      return null;
    })
    .filter(Boolean);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#bbfdbf" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.welcome}>Welcome, Pet Lover!</Text>

          <View style={styles.headerRow}>
            <Text style={styles.sectionTitle}>My Beloved Pets</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>
        </View>

        {/* PET CARDS */}
        <FlatList
          horizontal
          data={pets}
          keyExtractor={(item) => item.petId.toString()}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.petCard}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate("Vaccine", { pet: item })
              }
            >
              <Image
                source={{ uri: item.photo || FALLBACK_IMAGE }}
                style={styles.petImage}
              />

              <View style={styles.petContent}>
                <Text style={styles.petName}>{item.name}</Text>
                <Text style={styles.petBreed}>{item.breed}</Text>

                <View style={styles.cardFooter}>
                  <View style={styles.activeChip}>
                    <Text style={styles.activeText}>Active</Text>
                  </View>

                  <View style={styles.iconRow}>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate("Vaccine", { pet: item })
                      }
                    >
                      <Feather
                        name="check-square"
                        size={16}
                        color="#9CA3AF"
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate("Deworming", { pet: item })
                      }
                    >
                      <Feather
                        name="droplet"
                        size={16}
                        color="#9CA3AF"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* REMINDERS */}
        <View style={styles.reminderSection}>
          <Text style={styles.sectionTitle}>Upcoming Reminders</Text>

          {reminders.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.reminderCard}
              activeOpacity={0.85}
            >
              <View>
                <Text style={styles.reminderTitle}>{item.title}</Text>
                <Text style={styles.reminderPet}>{item.pet}</Text>
                <Text style={styles.reminderDate}>
                  {formatDate(item.date)}
                </Text>
              </View>

              <Feather
                name="chevron-right"
                size={20}
                color="#9CA3AF"
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0B0F14",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },

  welcome: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    color: "#E5E7EB",
    fontSize: 16,
    fontWeight: "600",
  },

  viewAll: {
    color: "#60A5FA",
    fontSize: 14,
  },

  petCard: {
    width: CARD_WIDTH,
    backgroundColor: "#111827",
    borderRadius: 20,
    marginRight: 16,
    overflow: "hidden",
    marginTop: 14,
  },

  petImage: {
    width: "100%",
    height: 160,
  },

  petContent: {
    padding: 14,
  },

  petName: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },

  petBreed: {
    color: "#9CA3AF",
    marginTop: 2,
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  activeChip: {
    backgroundColor: "#22C55E",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },

  activeText: {
    color: "#000",
    fontSize: 12,
    fontWeight: "600",
  },

  iconRow: {
    flexDirection: "row",
    gap: 14,
  },

  reminderSection: {
    paddingHorizontal: 16,
    marginTop: 24,
  },

  reminderCard: {
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 16,
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  reminderTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  reminderPet: {
    color: "#9CA3AF",
    marginTop: 4,
  },

  reminderDate: {
    color: "#60A5FA",
    marginTop: 4,
    fontSize: 13,
  },
});
