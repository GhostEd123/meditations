import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');
const cardWidth = (width - 60) / 2;

const TOPICS = [
  { id: '1', title: 'Reduce Stress',       color: Colors.light.topicCard1, image: require('@/assets/images/reduce_stress.png'),  height: 200 },
  { id: '2', title: 'Improve Performance', color: Colors.light.topicCard3, image: require('@/assets/images/performance.png'),    height: 170 },
  { id: '3', title: 'Increase Happiness',  color: Colors.light.topicCard2, image: require('@/assets/images/happiness.png'),      height: 170 },
  { id: '4', title: 'Reduce Anxiety',      color: Colors.light.topicCard5, image: require('@/assets/images/anxiety.png'),        height: 170 },
  { id: '5', title: 'Personal Growth',     color: Colors.light.topicCard6, image: require('@/assets/images/growth.png'),         height: 200 },
  { id: '6', title: 'Better Sleep',        color: Colors.light.topicCard7, image: require('@/assets/images/sleep.png'),          height: 170 },
   { id: '2', title: 'Improve Performance', color: Colors.light.topicCard3, image: require('@/assets/images/performance.png'),    height: 170 },
  { id: '3', title: 'Increase Happiness',  color: Colors.light.topicCard2, image: require('@/assets/images/happiness.png'),      height: 170 },

];

export default function ChooseTopicScreen() {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];


  const leftColumn  = TOPICS.filter((_, i) => i % 2 === 0);
  const rightColumn = TOPICS.filter((_, i) => i % 2 !== 0);

  const renderCard = (topic: typeof TOPICS[0], extraStyle?: object) => (
    <TouchableOpacity
      key={topic.id}
      style={[styles.card, { backgroundColor: topic.color, height: topic.height }, extraStyle]}
      onPress={() => router.push("/reminders")}
    >
      <Image
        source={topic.image}
        style={styles.cardImage}
        resizeMode="contain"
      />
      <Text style={styles.cardTitle}>{topic.title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={[styles.titleBold, { color: colors.darkText }]}>What Brings you</Text>
          <Text style={[styles.titleLight, { color: colors.darkText }]}>to Silent Moon?</Text>
          <Text style={[styles.subtitle, { color: colors.lightText }]}>choose a topic to focus on:</Text>
        </View>

       
        <View style={styles.grid}>
        
          <View style={styles.column}>
            {leftColumn.map((topic) => renderCard(topic))}
          </View>

        
          <View style={[styles.column, styles.rightColumnOffset]}>
            {rightColumn.map((topic) => renderCard(topic))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 60,
  },
  header: {
    marginBottom: 30,
  },
  titleBold: {
    fontSize: 28,
    fontWeight: '800',
  },
  titleLight: {
    fontSize: 28,
    fontWeight: '400',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 6,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  column: {
    width: cardWidth,
    gap: 20,
  },
  rightColumnOffset: {
    marginTop: 30, 
  },
  card: {
    width: '100%',
    borderRadius: 15,
    padding: 14,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  cardImage: {
    width: '100%',
    flex: 1,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 10,
  },
});