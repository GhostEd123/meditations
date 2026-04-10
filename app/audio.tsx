import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function AudioScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams<{ from?: string }>();
  const isSleep = from === 'sleep';


  const theme = {
    bg: isSleep ? '#03174C' : '#FAF8F5',
    circle1: isSleep ? '#0A2366' : '#FAF1E6',
    circle2: isSleep ? '#061B55' : '#FFF9F0',
    circle3: isSleep ? '#0D2A70' : '#FDF5E6',
    closeBg: isSleep ? 'rgba(255,255,255,0.12)' : '#fff',
    closeIcon: isSleep ? '#E6E7F2' : '#3F414E',
    actionBg: isSleep ? 'rgba(255,255,255,0.12)' : '#EBEAEC',
    actionIcon: isSleep ? '#98A1BD' : '#A1A4B2',
    title: isSleep ? '#E6E7F2' : '#3F414E',
    subtitle: isSleep ? '#98A1BD' : '#A1A4B2',
    controlIcon: isSleep ? '#98A1BD' : '#A1A4B2',
    playBg: isSleep ? '#E6E7F2' : '#3F414E',
    playIcon: isSleep ? '#03174C' : '#fff',
    playShadow: isSleep ? '#000' : '#3F414E',
    trackBg: isSleep ? '#1A2F6F' : '#EBEAEC',
    trackProgress: isSleep ? '#8E97FD' : '#3F414E',
    knob: isSleep ? '#8E97FD' : '#3F414E',
    timeText: isSleep ? '#98A1BD' : '#3F414E',
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={[styles.bgCircle, { top: -100, right: -100, backgroundColor: theme.circle1 }]} />
      <View style={[styles.bgCircle, { bottom: -150, left: -150, backgroundColor: theme.circle2 }]} />
      <View style={[styles.bgCircle, { top: height * 0.3, left: -50, width: 200, height: 200, backgroundColor: theme.circle3 }]} />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={[styles.closeButton, { backgroundColor: theme.closeBg }]}
            onPress={() => router.back()}
          >
            <Ionicons name="close" size={24} color={theme.closeIcon} />
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.actionBg }]}>
              <Ionicons name="heart-outline" size={24} color={theme.actionIcon} />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { marginLeft: 16, backgroundColor: theme.actionBg }]}>
              <Ionicons name="download-outline" size={24} color={theme.actionIcon} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.trackInfo}>
            <Text style={[styles.title, { color: theme.title }]}>
              {isSleep ? 'Night Island' : 'Focus Attention'}
            </Text>
            <Text style={[styles.subtitle, { color: theme.subtitle }]}>
              {isSleep ? 'SLEEP MUSIC' : '7 DAYS OF CALM'}
            </Text>
          </View>


          <View style={styles.controlsRow}>
            <TouchableOpacity style={styles.secondaryControl}>
              <Ionicons name="reload-outline" size={28} color={theme.controlIcon} style={{ transform: [{ scaleX: -1 }] }} />
              <Text style={[styles.controlLabel, { color: theme.controlIcon }]}>15</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.playButton,
                {
                  backgroundColor: theme.playBg,
                  shadowColor: theme.playShadow,
                },
              ]}
            >
              <Ionicons name="pause" size={32} color={theme.playIcon} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryControl}>
              <Ionicons name="reload-outline" size={28} color={theme.controlIcon} />
              <Text style={[styles.controlLabel, { color: theme.controlIcon }]}>15</Text>
            </TouchableOpacity>
          </View>


          <View style={styles.sliderContainer}>
            <View style={[styles.sliderTrack, { backgroundColor: theme.trackBg }]}>
              <View style={[styles.sliderProgress, { backgroundColor: theme.trackProgress }]} />
              <View style={[styles.sliderKnob, { backgroundColor: theme.knob }]} />
            </View>
            <View style={styles.timeRow}>
              <Text style={[styles.timeText, { color: theme.timeText }]}>01:30</Text>
              <Text style={[styles.timeText, { color: theme.timeText }]}>45:00</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgCircle: {
    position: 'absolute',
    width: 400,
    height: 400,
    borderRadius: 200,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  headerRight: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  trackInfo: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    letterSpacing: 2,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40,
    marginBottom: 60,
  },
  secondaryControl: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlLabel: {
    position: 'absolute',
    fontSize: 10,
    fontWeight: '700',
  },
  playButton: {
    width: 88,
    height: 88,
    borderRadius: 44,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  sliderContainer: {
    width: width - 48,
    marginTop: 20,
  },
  sliderTrack: {
    height: 4,
    borderRadius: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sliderProgress: {
    width: '20%',
    height: '100%',
    borderRadius: 2,
  },
  sliderKnob: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: -6,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
