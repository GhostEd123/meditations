import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
   Image as RNImage,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';

const { width } = Dimensions.get('window');

const TRACKS = [
  { id: '1', title: 'Focus Attention', duration: '10 MIN', active: true },
  { id: '2', title: 'Body Scan', duration: '5 MIN', active: false },
  { id: '3', title: 'Making Happiness', duration: '3 MIN', active: false },
  { id: '4', title: 'Deep Breath', duration: '10 MIN', active: false },
];

export default function CourseDetailsScreen() {
  const router = useRouter();
  const [voice, setVoice] = useState<'male' | 'female'>('male');

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
       
        <View style={styles.headerContainer}>
        
            <RNImage
                      source={require("@/assets/images/sunrise.png")}
                      style={styles.headerImage}
                      resizeMode="stretch"
                    />
          
          
          <SafeAreaView style={styles.headerOverlay}>
            <View style={styles.topBar}>
              <TouchableOpacity style={styles.roundButton} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={20} color="#000" />
              </TouchableOpacity>
              <View style={styles.topRightActions}>
                <TouchableOpacity style={styles.roundButtonAction}>
                  <Ionicons name="heart-outline" size={20} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.roundButtonAction}>
                  <Ionicons name="download-outline" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </View>

       
        <View style={styles.content}>
          <Text style={styles.title}>Happy Morning</Text>
          <Text style={styles.subtitle}>COURSE</Text>
          
          <Text style={styles.description}>
            Ease the mind into a restful night's sleep with these deep, ambient tones.
          </Text>

          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="heart" size={16} color="#FF80AB" />
              <Text style={styles.statText}>24.234 Favorites</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="headset" size={16} color="#81D4FA" />
              <Text style={styles.statText}>34.234 Listening</Text>
            </View>
          </View>

        
          <View style={styles.pickerContainer}>
            <Text style={styles.pickerTitle}>Pick a Narrator</Text>
            <View style={styles.pickerTabs}>
              <TouchableOpacity 
                style={[styles.pickerTab, voice === 'male' && styles.pickerTabActive]}
                onPress={() => setVoice('male')}
              >
                <Text style={[styles.pickerTabText, voice === 'male' && styles.pickerTabTextActive]}>
                  MALE VOICE
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.pickerTab, voice === 'female' && styles.pickerTabActive]}
                onPress={() => setVoice('female')}
              >
                <Text style={[styles.pickerTabText, voice === 'female' && styles.pickerTabTextActive]}>
                  FEMALE VOICE
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        
          <View style={styles.trackList}>
            {TRACKS.map((track) => (
              <TouchableOpacity 
                key={track.id} 
                style={styles.trackItem}
                onPress={() => router.push('/audio')}
              >
                <View style={[styles.playIconContainer, track.active && styles.playIconActive]}>
                  <Ionicons name={track.active ? 'pause' : 'play'} size={18} color={track.active ? '#fff' : '#8E97FD'} />
                </View>
                <View style={styles.trackInfo}>
                  <Text style={[styles.trackTitle, track.active && styles.trackTitleActive]}>
                    {track.title}
                  </Text>
                  <Text style={styles.trackDuration}>{track.duration}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    height: 320,
    width: '100%',
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#e6e7f2',
    justifyContent: 'center',
    alignItems: 'center',
    // shadowColor: '#000',
    // shadowOpacity: 0.1,
    // shadowRadius: 5,
    // elevation: 3,
  },
  topRightActions: {
    flexDirection: 'row',
    gap: 12,
  },
  roundButtonAction: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#3F414E',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#A1A4B2',
    marginTop: 4,
    letterSpacing: 1,
  },
  description: {
    fontSize: 15,
    color: '#A1A4B2',
    lineHeight: 24,
    marginTop: 16,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 13,
    color: '#A1A4B2',
    fontWeight: '500',
  },
  pickerContainer: {
    marginTop: 32,
  },
  pickerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3F414E',
  },
  pickerTabs: {
    flexDirection: 'row',
    marginTop: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F9',
  },
  pickerTab: {
    marginRight: 32,
    paddingBottom: 12,
  },
  pickerTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#8E97FD',
  },
  pickerTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#A1A4B2',
  },
  pickerTabTextActive: {
    color: '#8E97FD',
  },
  trackList: {
    marginTop: 8,
    paddingBottom: 40,
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F9',
  },
  playIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EBEAEC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIconActive: {
    backgroundColor: '#8E97FD',
    borderColor: '#8E97FD',
  },
  trackInfo: {
    marginLeft: 16,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3F414E',
  },
  trackTitleActive: {
    color: '#8E97FD',
  },
  trackDuration: {
    fontSize: 12,
    color: '#A1A4B2',
    marginTop: 2,
  },
});
