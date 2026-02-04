import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";

const API_URL = "https://script.google.com/macros/s/AKfycbzHl39C5vf8XqkI16fuy0yrM9nfLQ1EaQJyX2smrHWfOQlexle9iXY5wZshqRRiFwOK/exec";

const AddPetScreen = ({ navigation }) => {
  const [petName, setPetName] = useState("");
  const [species, setSpecies] = useState("Dog");
  const [breed, setBreed] = useState("");
  const [dob, setDob] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [photo, setPhoto] = useState(null);

  /* ================= PHOTO PICKER ================= */
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.6,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  /* ================= SAVE PET ================= */
  const handleSavePet = async () => {
    if (!petName || !dob) {
      Alert.alert("Missing fields", "Pet name and Date of Birth are required");
      return;
    }

    const formattedDob = dob.toISOString().split("T")[0]; // YYYY-MM-DD

    const payload = {
      sheet: "Pets",
      values: [
        Date.now(),
        petName,
        species,
        breed,
        formattedDob,
        photo || "",
      ],
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success) {
        Alert.alert("Success", "Pet added successfully");
        navigation.goBack();
      } else {
        Alert.alert("Error", "Failed to save pet");
      }
    } catch (error) {
        if(error.message.includes("Network request failed")){
            Alert.alert("Network Error", "Check internet connection");
        }
    }
  };

  /* ================= DATE CHANGE ================= */
  const onDateChange = (_, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) setDob(selectedDate);
  };

  const displayDate = dob
    ? dob.toLocaleDateString("en-GB") // DD/MM/YYYY
    : "DD / MM / YYYY";

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add New Pet</Text>

        <TouchableOpacity onPress={handleSavePet}>
          <Feather name="check" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Photo Upload */}
        <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.photo} />
          ) : (
            <>
              <Feather name="camera" size={28} color="#9CA3AF" />
              <Text style={styles.photoText}>Add Photo</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Pet Name */}
        <Text style={styles.label}>Pet Name</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Buddy"
          placeholderTextColor="#6B7280"
          value={petName}
          onChangeText={setPetName}
        />

        {/* Species */}
        <Text style={styles.label}>Species</Text>
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>{species}</Text>
          <Feather name="chevron-down" size={18} color="#9CA3AF" />
        </TouchableOpacity>

        {/* Breed */}
        <Text style={styles.label}>Breed</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Golden Retriever"
          placeholderTextColor="#6B7280"
          value={breed}
          onChangeText={setBreed}
        />

        {/* DOB */}
        <Text style={styles.label}>Date of Birth</Text>
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={{ color: dob ? "#FFFFFF" : "#6B7280", marginTop: 14 }}>
            {displayDate}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={dob || new Date()}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onDateChange}
            maximumDate={new Date()}
          />
        )}

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSavePet}>
          <Text style={styles.saveText}>Save Pet</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddPetScreen;


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B0F14",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#1F2937",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  container: {
    padding: 16,
  },

  /* Photo Upload */
  photoBox: {
    height: 140,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#bbfdbf",
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  photoText: {
    marginTop: 6,
    color: "#9CA3AF",
    fontSize: 13,
  },

  /* Inputs */
  label: {
    color: "#E5E7EB",
    fontSize: 13,
    marginBottom: 6,
    marginTop: 14,
  },

  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#111827",
    paddingHorizontal: 14,
    color: "#FFFFFF",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  dropdown: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#111827",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  dropdownText: {
    color: "#FFFFFF",
    fontSize: 14,
  },

  /* Save Button */
  saveButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: "#bbfdbf",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
    marginBottom: Platform.OS === "ios" ? 10 : 20,
  },

  saveText: {
    color: "#000000",
    fontSize: 15,
    fontWeight: "600",
  },
});
