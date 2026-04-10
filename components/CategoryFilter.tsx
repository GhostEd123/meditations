import React from "react";
import {
  Image as RNImage,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";



export const FILTERS = [
  { id: "all", label: "All", image: require("@/assets/images/all.png") },
  { id: "my", label: "My", image: require("@/assets/images/my.png") },
  {
    id: "anxious",
    label: "Anxious",
    image: require("@/assets/images/anxious.png"),
  },
  {
    id: "sleep",
    label: "Sleep",
    image: require("@/assets/images/sleep_icon.png"),
  },
  { id: "kids", label: "Kids", image: require("@/assets/images/kids.png") },
];


export type FilterItem = (typeof FILTERS)[0];

interface CategoryFilterProps {
  activeFilter: string;
  onFilterChange: (id: string) => void;
  variant?: "light" | "dark";
  containerStyle?: ViewStyle;
}



const FilterChip = ({
  item,
  active,
  onPress,
  variant,
}: {
  item: FilterItem;
  active: boolean;
  onPress: () => void;
  variant: "light" | "dark";
}) => {
  const isDark = variant === "dark";

  return (
    <TouchableOpacity onPress={onPress} style={styles.filterChipWrapper}>
      <View
        style={[
          styles.filterChip,
          isDark && styles.filterChipDark,
          active && (isDark ? styles.filterChipActiveDark : styles.filterChipActive),
        ]}
      >
        <RNImage
          source={item.image}
          style={styles.filterImage}
          resizeMode="cover"
        />
      </View>
      <Text
        style={[
          styles.filterLabel,
          isDark && styles.filterLabelDark,
          active && (isDark ? styles.filterLabelActiveDark : styles.filterLabelActive),
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );
};



export default function CategoryFilter({
  activeFilter,
  onFilterChange,
  variant = "light",
  containerStyle,
}: CategoryFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.filterRow, containerStyle]}
    >
      {FILTERS.map((f) => (
        <FilterChip
          key={f.id}
          item={f}
          active={activeFilter === f.id}
          onPress={() => onFilterChange(f.id)}
          variant={variant}
        />
      ))}
    </ScrollView>
  );
}

// ─── Styles ────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  filterRow: { paddingVertical: 24, gap: 16 },
  filterChipWrapper: { alignItems: "center", width: 70 },

 
  filterChip: {
    width: 65,
    height: 65,
    borderRadius: 25,
    backgroundColor: "#A0A3B1",
    justifyContent: "center",
    alignItems: "center",
  },
  filterChipActive: {
    backgroundColor: "#7B8FF7",
  },
  filterLabel: {
    fontSize: 12,
    color: "#aaa",
    marginTop: 6,
    fontWeight: "500",
  },
  filterLabelActive: { color: "#7B8FF7", fontWeight: "700" },

  
  filterChipDark: {
    backgroundColor: "#586894",
  },
  filterChipActiveDark: {
    backgroundColor: "#7B8FF7",
  },
  filterLabelDark: {
    color: "#98A1BD",
  },
  filterLabelActiveDark: {
    color: "#E6E7F2",
    fontWeight: "700",
  },

  filterImage: { width: 26, height: 24 },
});
