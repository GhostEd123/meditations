import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Colors } from '@/constants/theme';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScrollTimePicker } from '@/components/ScrollTimePicker';
import { router } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';

const DAYS = ['SU', 'M', 'T', 'W', 'TH', 'F', 'S'];

export default function RemindersScreen() {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];
  const [selectedDays, setSelectedDays] = useState<string[]>(['SU', 'W', 'F']);

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <Text style={[styles.title, { color: colors.darkText }]}>What time would you</Text>
        <Text style={[styles.title, { color: colors.darkText }]}>like to meditate?</Text>
        <Text style={[styles.subtitle, { color: colors.lightText }]}>
          Any time you can choose but We recommend first thing in the morning.
        </Text>

       
        <ScrollTimePicker onTimeChange={(time) => console.log('Selected time:', time)} />

        <Text style={[styles.title, { color: colors.darkText, marginTop: 40 }]}>Which day would you</Text>
        <Text style={[styles.title, { color: colors.darkText }]}>like to meditate?</Text>
        <Text style={[styles.subtitle, { color: colors.lightText }]}>
          Everyday is best, but we recommend picking at least five.
        </Text>

        <View style={styles.daysContainer}>
          {DAYS.map((day) => {
            const isSelected = selectedDays.includes(day);
            return (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayCircle,
                  { 
                    backgroundColor: isSelected ? colors.darkText : 'transparent',
                    borderColor: colors.lightText,
                    borderWidth: isSelected ? 0 : 1
                  }
                ]}
                onPress={() => toggleDay(day)}
              >
                <Text 
                  style={[
                    styles.dayText, 
                    { color: isSelected ? '#FFFFFF' : colors.lightText }
                  ]}
                >
                  {day}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        <PrimaryButton 
          title="SAVE" 
          onPress={() => router.replace('/(tabs)')} 
          style={styles.saveButton}
        />

        <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
           <Text style={[styles.noThanks, { color: colors.darkText }]}>NO THANKS</Text>
        </TouchableOpacity>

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
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 30,
    lineHeight: 24,
  },
  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 40,
  },
  dayCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  saveButton: {
    marginBottom: 20,
  },
  noThanks: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
    padding: 10,
  },
});
