import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Image as RNImage,
} from "react-native";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function SleepScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
     
   

      <SafeAreaView style={styles.safeArea}>

        <View style={styles.content}>
          <Text style={styles.title}>Welcome to Sleep</Text>
          <Text style={styles.subtitle}>
            Explore the new king of sleep. It uses sound{"\n"}and visualization
            to create perfect conditions{"\n"}for refreshing sleep.
          </Text>
        </View>
 

        <View style={styles.illustrationContainer}>
          <RNImage
            source={require("@/assets/images/sleep_welcome.png")}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

     

   
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.85}
            onPress={() => router.push("/sleep_stories")}
          >
            <Text style={styles.buttonText}>GET STARTED</Text>
          </TouchableOpacity>
        </View>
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
  star: {
    position: "absolute",
    backgroundColor: "#fff",
    borderRadius: 4,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
   
  },
  illustration: {
    width: width ,
    height: width * 1.2,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 32,
    marginTop: 60,
    position: "relative"

  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#E6E7F2",
    textAlign: "center",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 15,
    color: "#98A1BD",
    textAlign: "center",
    lineHeight: 24,
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 30,
    // paddingTop: 300,

  },
  button: {
    backgroundColor: "#8E97FD",
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1.5,
  },
});
