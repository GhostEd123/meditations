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
import SleepStoriesGrid from "@/components/SleepStoriesGrid";

const { width } = Dimensions.get("window");


export default function SleepPlayOptionScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
   
        <View style={styles.headerContainer}>
          <RNImage
            source={require("@/assets/images/night_island.png")}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <SafeAreaView style={styles.headerOverlay}>
            <View style={styles.topBar}>
              <TouchableOpacity
                style={styles.roundButton}
                onPress={() => router.back()}
              >
                <Ionicons name="arrow-back" size={20} color="#000" />
              </TouchableOpacity>
              <View style={styles.topRightActions}>
                <TouchableOpacity style={styles.roundButtonAction}>
                  <Ionicons name="heart-outline" size={20} color="#E6E7F2" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.roundButtonAction}>
                  <Ionicons
                    name="download-outline"
                    size={20}
                    color="#E6E7F2"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Night Island</Text>
          <Text style={styles.subtitle}>45 MIN · SLEEP MUSIC</Text>

          <Text style={styles.description}>
            Ease the mind into a restful night's sleep with these deep, ambient
            tones.
          </Text>

         
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="heart" size={16} color="#e6e7f2" />
              <Text style={styles.statText}>24,234 Favorites</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="headset" size={16} color="#e6e7f2" />
              <Text style={styles.statText}>34,234 Listening</Text>
            </View>
          </View>

   
          <Text style={styles.relatedTitle}>Related</Text>
          <SleepStoriesGrid />

          <TouchableOpacity
            style={styles.playButton}
            activeOpacity={0.85}
            onPress={() => router.push("/audio?from=sleep")}
          >
            <Text style={styles.playButtonText}>PLAY</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#03174C",
  },
  headerContainer: {
    height: 320,
    width: "100%",
    position: "relative",
  },
  headerImage: {
    width: "100%",
    height: "100%",
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#e6e7f2",
    justifyContent: "center",
    alignItems: "center",
  },
  topRightActions: {
    flexDirection: "row",
    gap: 12,
  },
  roundButtonAction: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#E6E7F2",
  },
  subtitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#98A1BD",
    marginTop: 6,
    letterSpacing: 1,
  },
  description: {
    fontSize: 15,
    color: "#98A1BD",
    lineHeight: 24,
    marginTop: 16,
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 20,
    gap: 24,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statText: {
    fontSize: 13,
    color: "#e6e7f2",
    fontWeight: "500",
  },
  relatedTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#E6E7F2",
    marginTop: 32,
    marginBottom: 16,
  },
  playButton: {
    backgroundColor: "#8E97FD",
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 32,
  },
  playButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1.5,
  },
});

