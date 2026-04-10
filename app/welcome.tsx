import { AppLogo } from "@/components/AppLogo";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { FontAwesome5 } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image as RNImage,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from "react-native";

const { width } = Dimensions.get("window");

export default function WelcomeScreen() {
  const theme = useColorScheme() ?? "light";
  const colors = Colors[theme];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.primary }]}
    >
      <View style={styles.content}>
          <AppLogo showIllustration={false} logoColor="#ffffff" />

        <View style={styles.textContainer}>
          <Text style={styles.title}>Hi Afsar, Welcome</Text>
          <Text style={styles.title}>to Silent Moon</Text>
          <Text style={styles.subtitle}>
            Explore the app, Find some peace of mind to prepare for meditation.
          </Text>
        </View>

        <View style={styles.illustrationContainer}>
          <RNImage
            source={require("@/assets/images/welcome.png")}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="GET STARTED"
            onPress={() => router.push("/choose-topic")}
            type="secondary"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 60,
  },
  logoText: {
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 40,
    marginTop: 40,

  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFECCC",
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#EBEAEC",
    textAlign: "center",
    marginTop: 15,
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  illustrationContainer: {
    flex: 1,
    width: width,
    alignItems: "center",
    justifyContent: "center",
     marginTop: 160,
  },
  illustration: {
    width: "100%",
    // height: '100%',
    // borderWidth : 2
  },
  buttonContainer: {
    width: "100%",
    paddingBottom: 40,
  },
});
