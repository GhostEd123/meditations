import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { AppLogo } from '@/components/AppLogo';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        

        <View style={styles.header}>
           <AppLogo showIllustration={false} />
        </View>

       
        <View style={styles.greetingContainer}>
          <Text style={[styles.greetingText, { color: colors.darkText }]}>Good Morning, Afsar</Text>
          <Text style={[styles.subGreetingText, { color: colors.lightText }]}>We Wish you have a good day</Text>
        </View>

      
        <View style={styles.cardsRow}>
           <TouchableOpacity 
             style={[styles.mainCard, { backgroundColor: '#8E97FD' }]}
             onPress={() => router.push('/course_details')}
           >
              <View style={styles.cardImagePlaceholder}>
                  <Image source={require('@/assets/images/happiness.png')} style={styles.cardIllustration} resizeMode="contain" />
              </View>
              <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>Basics</Text>
                  <Text style={styles.cardType}>COURSE</Text>
              </View>
              <View style={styles.cardFooter}>
                  <Text style={styles.cardDuration}>3-10 MIN</Text>
                  <View style={styles.startButtonLight}>
                      <Text style={styles.startButtonTextDark}>START</Text>
                  </View>
              </View>
           </TouchableOpacity>

           <TouchableOpacity style={[styles.mainCard, { backgroundColor: '#FFC97E' }]}>
              <View style={styles.cardImagePlaceholder}>
                  <Image source={require('@/assets/images/performance.png')} style={styles.cardIllustration} resizeMode="contain" />
              </View>
              <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>Relaxation</Text>
                  <Text style={styles.cardType}>MUSIC</Text>
              </View>
              <View style={styles.cardFooter}>
                  <Text style={styles.cardDuration}>3-10 MIN</Text>
                  <View style={styles.startButtonDark}>
                      <Text style={styles.startButtonTextLight}>START</Text>
                  </View>
              </View>
           </TouchableOpacity>
        </View>

        
        <TouchableOpacity style={[styles.dailyBanner, { backgroundColor: colors.darkText }]}>
           <View>
              <Text style={styles.bannerTitle}>Daily Thought</Text>
              <Text style={styles.bannerSubtitle}>Meditation • 3-10 MIN</Text>
           </View>
           <View style={styles.playButton}>
              <Ionicons name="play" size={24} color={colors.darkText} />
           </View>
        </TouchableOpacity>

     
        <View style={styles.recommendedContainer}>
           <Text style={[styles.sectionTitle, { color: colors.darkText }]}>Recommended for you</Text>
           <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
              <TopicCard title="Focus" image={require('@/assets/images/anxiety.png')} color="#AFE0CA" />
              <TopicCard title="Happiness" image={require('@/assets/images/happiness.png')} color="#FAD6A5" />
              <TopicCard title="Growth" image={require('@/assets/images/growth.png')} color="#D9A5B5" />
           </ScrollView>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

function TopicCard({ title, image, color }: { title: string; image: any; color: string }) {
  return (
    <TouchableOpacity style={styles.topicCard}>
      <View style={[styles.topicImageContainer, { backgroundColor: color }]}>
        <Image source={image} style={styles.topicImage} resizeMode="contain" />
      </View>
      <Text style={styles.topicTitle}>{title}</Text>
      <Text style={styles.topicSubtitle}>MEDITATION • 3-10 MIN</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    marginTop: 10,
    alignItems: 'center',
  },
  greetingContainer: {
    marginTop: 30,
    marginBottom: 20,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subGreetingText: {
    fontSize: 18,
    marginTop: 5,
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  mainCard: {
    width: '48%',
    borderRadius: 15,
    padding: 15,
    height: 210,
    justifyContent: 'space-between',
  },
  cardImagePlaceholder: {
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIllustration: {
    width: '100%',
    height: 80,
  },
  cardContent: {
    marginTop: 5,
  },
  cardTitle: {
    color: '#FFECCC',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardType: {
    color: '#FFECCC',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  cardDuration: {
    color: '#FFECCC',
    fontSize: 11,
    fontWeight: '600',
  },
  startButtonLight: {
    backgroundColor: '#EBEAEC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  startButtonDark: {
    backgroundColor: '#3F414E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  startButtonTextDark: {
    color: '#3F414E',
    fontSize: 12,
    fontWeight: 'bold',
  },
  startButtonTextLight: {
    color: '#FFECCC',
    fontSize: 12,
    fontWeight: 'bold',
  },
  dailyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 15,
    height: 95,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bannerSubtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 5,
  },
  playButton: {
    backgroundColor: '#FFFFFF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recommendedContainer: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  horizontalScroll: {
    paddingRight: 20,
  },
  topicCard: {
    width: 160,
    marginRight: 15,
  },
  topicImageContainer: {
    height: 110,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  topicImage: {
    width: '80%',
    height: '80%',
  },
  topicTitle: {
    color: '#3F414E',
    fontSize: 18,
    fontWeight: 'bold',
  },
  topicSubtitle: {
    color: '#A1A4B2',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 5,
  },
});
