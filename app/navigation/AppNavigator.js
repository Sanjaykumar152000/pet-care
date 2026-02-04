import React, { useCallback, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  useWindowDimensions,
} from "react-native";
import { TabView } from "react-native-tab-view";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import DashboardScreen from "../screens/DashboardScreen";
import AddPetScreen from "../screens/AddPetScreen";
// import VaccineScreen from "../screens/VaccineScreen";
// import DewormingScreen from "../screens/DewormingScreen";

const AppNavigator = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const layout = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isTablet = layout.width >= 768;
  const iconSize = isTablet ? 26 : 22;

  const routes = useMemo(
  () => [
    { key: "Pets", title: "Pets", icon: "home" },
    { key: "AddPet", title: "Add Pet", icon: "plus-circle" },
  ],
  []
);


  const renderScene = useCallback(({ route }) => {
    switch (route.key) {
      case "Pets":
        return <DashboardScreen />;
        case "AddPet":
        return <AddPetScreen />;
        // case "Vaccine":
        // return <VaccineScreen />;
        // case "Deworming":
        // return <DewormingScreen />;
      
      default:
        return (
          <View style={styles.placeholder}>
            <Text style={{ color: "white", fontSize: 20 }}>
              {route.title}
            </Text>
          </View>
        );
    }
  }, []);

  return (
    <View style={styles.container}>
      <TabView
        navigationState={{ index: activeIndex, routes }}
        renderScene={renderScene}
        onIndexChange={setActiveIndex}
        initialLayout={{ width: layout.width }}
        renderTabBar={() => null}
        lazy
      />

      {/* Floating Tab Bar */}
      <View
        style={[
          styles.tabBarWrapper,
          { bottom: insets.bottom > 0 ? insets.bottom : 14 },
        ]}
      >
        <View style={styles.tabBar}>
          {routes.map((tab, index) => {
            const focused = index === activeIndex;

            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.tabItem}
                onPress={() => setActiveIndex(index)}
                activeOpacity={0.85}
              >
                <View
                  style={[
                    styles.iconWrapper,
                    focused && styles.iconWrapperActive,
                  ]}
                >
                  <Feather
                    name={tab.icon}
                    size={iconSize}
                    color={focused ? "#bbfdbf" : "#9CA3AF"}
                  />
                </View>

                {focused && (
                  <Text style={styles.tabLabel}>{tab.title}</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default AppNavigator;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  tabBarWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },

  tabBar: {
    width: "92%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 22,
    backgroundColor: "#000000",

    elevation: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },

  tabItem: {
    flex: 1,
    alignItems: "center",
  },

  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#363936",
  },

  iconWrapperActive: {
    backgroundColor: "#363936",
  },

  tabLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "600",
    color: "#bbfdbf",
  },
});
