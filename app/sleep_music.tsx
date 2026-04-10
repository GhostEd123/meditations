import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Image as RNImage,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");
const CARD_HALF = (width - 64) / 2;



const MUSIC_ITEMS = [
  {
    id: "1",
    title: "Night Island",
    subtitle: "45 MIN · SLEEP MUSIC",
    image: require("@/assets/images/night_island.png"),
  },
  {
    id: "2",
    title: "Sweet Sleep",
    subtitle: "45 MIN · SLEEP MUSIC",
    image: require("@/assets/images/sweet_sleep.png"),
  },
  {
    id: "3",
    title: "Good Night",
    subtitle: "45 MIN · SLEEP MUSIC",
    image: require("@/assets/images/good_night.png"),
  },
  {
    id: "4",
    title: "Moon Clouds",
    subtitle: "45 MIN · SLEEP MUSIC",
    image: require("@/assets/images/moon_clouds.png"),
  },
  {
    id: "5",
    title: "Sweet Sleep",
    subtitle: "31 MIN · SLEEP MUSIC",
    image: require("@/assets/images/sweet_sleep.png"),
  },
  {
    id: "6",
    title: "Night Island",
    subtitle: "45 MIN · SLEEP MUSIC",
    image: require("@/assets/images/night_island.png"),
  },
];



export default function SleepMusicScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={22} color="#E6E7F2" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Sleep Music</Text>
          <View style={{ width: 44 }} />
        </View>

        {/* Grid */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.grid}>
            {MUSIC_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.gridCard}
                activeOpacity={0.85}
                onPress={() => router.push("/audio?from=sleep")}
              >
                <RNImage
                  source={item.image}
                  style={styles.gridImage}
                  resizeMode="cover"
                />
                <Text style={styles.gridTitle}>{item.title}</Text>
                <Text style={styles.gridSubtitle}>{item.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.12)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#E6E7F2",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "space-between",
  },
  gridCard: {
    width: CARD_HALF,
    marginBottom: 8,
  },
  gridImage: {
    width: "100%",
    height: 130,
    borderRadius: 14,
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#E6E7F2",
    marginTop: 8,
  },
  gridSubtitle: {
    fontSize: 11,
    color: "#98A1BD",
    marginTop: 2,
  },
});
