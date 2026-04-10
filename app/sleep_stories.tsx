import CategoryFilter from "@/components/CategoryFilter";
import SleepStoriesGrid from "@/components/SleepStoriesGrid";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image as RNImage,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const CARD_FULL = width - 48;

export default function SleepStoriesScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
    
          <Text style={styles.screenTitle}>Sleep Stories</Text>
          <Text style={styles.screenSubtitle}>
            Soothing bedtime stories to help you fall{"\n"}into a deep and
            natural sleep
          </Text>

          <CategoryFilter
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            variant="dark"
          />

      
          <TouchableOpacity
            style={styles.featuredCard}
            activeOpacity={0.9}
            onPress={() => router.push("/sleep_play_option")}
          >
            <RNImage
              source={require("@/assets/images/ocean_moon.png")}
              style={styles.featuredImage}
              resizeMode="contain"
            />
            <View style={styles.featuredOverlay}>
              <View>
                <Text style={styles.featuredTitle}>The Ocean Moon</Text>
                <Text style={styles.featuredSub}>
                  Non-stop mix of our{"\n"}most popular sleep audio
                </Text>
              </View>
              <TouchableOpacity
                style={styles.startButton}
                onPress={() => router.push("/sleep_play_option")}
              >
                <Text style={styles.startButtonText}>START</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>

          <SleepStoriesGrid />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#03174C",
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#E6E7F2",
    textAlign: "center",
  },
  screenSubtitle: {
    fontSize: 14,
    color: "#98A1BD",
    textAlign: "center",
    lineHeight: 22,
    marginTop: 10,
  },

  // Featured
  featuredCard: {
    width: CARD_FULL,
    height: 180,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 24,
  },
  featuredImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  featuredOverlay: {
    position: "relative",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    // backgroundColor: "rgba(3,23,76,0.45)",
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#E6E7F2",
    marginTop: 10,

  },
  featuredSub: {
    fontSize: 12,
    color: "#f9f9ff",
    marginTop: 10,
    lineHeight: 18,
    textAlign: "center",
  },
  startButton: {
    backgroundColor: "#ebeaec",
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 10,
    marginTop: 30,

  },
  startButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#000",
    letterSpacing: 1,
  },
});
