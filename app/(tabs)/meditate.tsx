import { Ionicons } from "@expo/vector-icons";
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
import CategoryFilter from "@/components/CategoryFilter";

const { width } = Dimensions.get("window");
const CARD_FULL = width - 48;
const CARD_HALF = (width - 64) / 2;



const FEATURED = {
  title: "Daily Calm",
  subtitle: "APR 30 · PAUSE PRACTICE",
};

const GRID_ITEMS = [
  {
    id: "1",
    title: "7 Days of Calm",
    image: require("@/assets/images/7_days.png"),
    large: true,
  },
  {
    id: "2",
    title: "Anxiet Release",
    image: require("@/assets/images/anxiety.png"),
    large: true,
  },
  {
    id: "3",
    title: "Morning Rise",
    image: require("@/assets/images/green_trees.png"),
    large: false,
  },
  {
    id: "4",
    title: "Forest Walk",
    image: require("@/assets/images/beach.png"),
    large: false,
  },
];



const FeaturedCard = ({ onPress }: { onPress: () => void }) => (
  <TouchableOpacity
    style={styles.featuredCard}
    activeOpacity={0.9}
    onPress={onPress}
  >
    <RNImage
      source={require("@/assets/images/daily_calm.png")}
      style={styles.featuredImage}
      resizeMode="cover"
    />
    <View style={styles.featuredOverlay}>
      <View>
        <Text style={styles.featuredTitle}>{FEATURED.title}</Text>
        <Text style={styles.featuredSub}>{FEATURED.subtitle}</Text>
      </View>
      <View style={styles.playCircle}>
        <Ionicons name="play" size={18} color="#333" />
      </View>
    </View>
  </TouchableOpacity>
);

const GridCard = ({
  item,
  onPress,
}: {
  item: (typeof GRID_ITEMS)[0];
  onPress: () => void;
}) => (
  <TouchableOpacity
    style={[styles.gridCard, { width: item.large ? CARD_HALF : CARD_HALF }]}
    activeOpacity={0.9}
    onPress={onPress}
  >
    <RNImage source={item.image} style={styles.gridImage} resizeMode="cover" />
    <View style={styles.gridOverlay}>
      <Text style={styles.gridTitle}>{item.title}</Text>
    </View>
  </TouchableOpacity>
);


export default function MeditateScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Meditate</Text>
        <Text style={styles.screenSubtitle}>
          we can learn how to recognize when our minds{"\n"}are doing their
          normal everyday acrobatics.
        </Text>

        <CategoryFilter
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          variant="light"
        />

        <FeaturedCard onPress={() => router.push("/audio")} />

        <View style={styles.grid}>
          {GRID_ITEMS.map((item) => (
            <GridCard
              key={item.id}
              item={item}
              onPress={() => router.push("/audio")}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingHorizontal: 24, paddingTop: 32, paddingBottom: 24 },

  screenTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1A1A2E",
    textAlign: "center",
  },
  screenSubtitle: {
    fontSize: 13,
    color: "#aaa",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
  },


  featuredCard: {
    width: CARD_FULL,
    height: 110,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 16,
  },
  featuredImage: { width: "100%", height: "100%" },
  featuredOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
   
  },
  featuredTitle: { fontSize: 16, fontWeight: "800", color: "#000" },
  featuredSub: { fontSize: 11, color: "#000" , marginTop: 2 },
  playCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "space-between",
  },
  gridCard: {
    borderRadius: 14,
    overflow: "hidden",
    height: 160,
    marginBottom: 0,
  },
  gridImage: { width: "100%", height: "100%" },

  gridOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.22)",
  },
  gridTitle: { fontSize: 14, fontWeight: "700", color: "#fff" },
});
