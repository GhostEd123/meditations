import { Tabs } from 'expo-router';
import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

const TABS = [
  {
    name: 'index',
    title: 'Home',
    iconType: 'Ionicons',
    activeIcon: 'home',
    inactiveIcon: 'home-outline',
    isSpecial: true,
  },
  {
    name: 'sleep',
    title: 'Sleep',
    iconType: 'Ionicons',
    activeIcon: 'moon',
    inactiveIcon: 'moon-outline',
  },
  {
    name: 'meditate',
    title: 'Meditate',
    iconType: 'MaterialCommunityIcons',
    activeIcon: 'flower-tulip-outline',
    inactiveIcon: 'flower-tulip-outline',
  },
  {
    name: 'music',
    title: 'Music',
    iconType: 'Ionicons',
    activeIcon: 'musical-notes',
    inactiveIcon: 'musical-notes-outline',
  },
  {
    name: 'afsar',
    title: 'Afsar',
    iconType: 'FontAwesome5',
    activeIcon: 'user-alt',
    inactiveIcon: 'user',
  },
];

export default function TabLayout() {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];

  return (
    <Tabs
      screenOptions={({ route }) => {
        const isSleep = route.name === 'sleep';

        return {
          tabBarActiveTintColor: isSleep ? '#8E97FD' : colors.primary,
          tabBarInactiveTintColor: isSleep ? '#5C6684' : '#A0A3B1',
          headerShown: false,
          tabBarStyle: {
            backgroundColor: isSleep ? '#03174C' : '#FFFFFF',
            borderTopWidth: 0,
            elevation: 0,
            height: Platform.OS === 'ios' ? 90 : 70,
            paddingBottom: Platform.OS === 'ios' ? 30 : 10,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        };
      }}>
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, focused }) => {
              const iconName = focused ? tab.activeIcon : tab.inactiveIcon;
              
              const Icon = 
                tab.iconType === 'Ionicons' ? Ionicons :
                tab.iconType === 'MaterialCommunityIcons' ? MaterialCommunityIcons :
                FontAwesome5;

              if (tab.isSpecial) {
                return (
                  <View style={[styles.iconContainer, focused && { backgroundColor: '#8E97FD', borderRadius: 15 }]}>
                    <Icon name={iconName as any} size={24} color={focused ? "#FFFFFF" : color} />
                  </View>
                );
              }

              return <Icon name={iconName as any} size={tab.iconType === 'FontAwesome5' ? 20 : 24} color={color} />;
            },
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    padding: 6,
  }
});
