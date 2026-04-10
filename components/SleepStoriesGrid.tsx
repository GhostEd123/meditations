import React from "react";
import {
  Dimensions,
  Image as RNImage,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");
const CARD_HALF = (width - 64) / 2;

export const STORY_ITEMS = [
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
];

interface SleepStoriesGridProps {
  onItemPress?: (item: (typeof STORY_ITEMS)[0]) => void;
}

export default function SleepStoriesGrid({ onItemPress }: SleepStoriesGridProps) {
  const router = useRouter();

 

  return (
    <View style={styles.grid}>
      {STORY_ITEMS.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.gridCard}
          activeOpacity={0.9}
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
  );
}

const styles = StyleSheet.create({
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
