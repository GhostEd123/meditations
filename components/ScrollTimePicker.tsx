import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  NativeSyntheticEvent,
  NativeScrollEvent,
  ViewStyle,
} from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ScrollTimePickerProps {
  onTimeChange?: (time: { hour: string; minute: string; meridian: string }) => void;
}

const ITEM_HEIGHT = 40;
const VISIBLE_ITEMS = 7;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;


const REPEAT_COUNT = 40;


const CENTER_REPEAT = Math.floor(REPEAT_COUNT / 2);


const HOURS_BASE = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
const MINUTES_BASE = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
const MERIDIANS_BASE = ['AM', 'PM'];


function buildRepeatedData(base: string[]): string[] {
  const result: string[] = [];
  for (let r = 0; r < REPEAT_COUNT; r++) {
    for (const item of base) {
      result.push(item);
    }
  }
  return result;
}

const HOURS_DATA = buildRepeatedData(HOURS_BASE);
const MINUTES_DATA = buildRepeatedData(MINUTES_BASE);


const MERIDIANS_DATA = MERIDIANS_BASE;

function getInitialOffset(baseLength: number, targetIndex: number): number {
  const centerStart = CENTER_REPEAT * baseLength;
  return (centerStart + targetIndex) * ITEM_HEIGHT;
}



interface ColumnProps {
  data: string[];
  initialIndex: number;
  onValueChange: (value: string) => void;
  baseLength: number;
  isLooping: boolean;
  style?: ViewStyle;
  textColor: string;
  activeTextColor: string;
  lineColor: string;
}

function ScrollColumn({
  data,
  initialIndex,
  onValueChange,
  baseLength,
  isLooping,
  style,
  textColor,
  activeTextColor,
  lineColor,
}: ColumnProps) {
  const scrollY = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<any>(null);
  const isScrolling = useRef(false);

  // Calculate padding to center items
  const topPadding = (PICKER_HEIGHT - ITEM_HEIGHT) / 2;
  const bottomPadding = (PICKER_HEIGHT - ITEM_HEIGHT) / 2;

  const initialOffset = isLooping
    ? getInitialOffset(baseLength, initialIndex)
    : initialIndex * ITEM_HEIGHT;

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const y = event.nativeEvent.contentOffset.y;
      const index = Math.round(y / ITEM_HEIGHT);
      const clampedIndex = Math.max(0, Math.min(index, data.length - 1));

      if (isLooping) {
       
        const baseIndex = clampedIndex % baseLength;
        onValueChange(data[clampedIndex]);

       
        const centerStart = CENTER_REPEAT * baseLength;
        const newIndex = centerStart + baseIndex;
        if (Math.abs(clampedIndex - newIndex) > baseLength * 5) {
          flatListRef.current?.scrollToOffset({
            offset: newIndex * ITEM_HEIGHT,
            animated: false,
          });
        }
      } else {
        if (clampedIndex < data.length) {
          onValueChange(data[clampedIndex]);
        }
      }

      isScrolling.current = false;
    },
    [data, baseLength, isLooping, onValueChange]
  );

  const renderItem = useCallback(
    ({ index }: { index: number }) => {
      const inputRange: number[] = [];
      const opacityOutput: number[] = [];
      const scaleOutput: number[] = [];

     
      for (let i = -3; i <= 3; i++) {
        inputRange.push((index + i) * ITEM_HEIGHT);
      }

      
      opacityOutput.push(0.0);  // -3
      opacityOutput.push(0.15); // -2
      opacityOutput.push(0.4);  // -1
      opacityOutput.push(1.0);  // center (0)
      opacityOutput.push(0.4);  // +1
      opacityOutput.push(0.15); // +2
      opacityOutput.push(0.0);  // +3

     
      scaleOutput.push(0.7);  // -3
      scaleOutput.push(0.8);  // -2
      scaleOutput.push(0.9);  // -1
      scaleOutput.push(1.0);  // center (0)
      scaleOutput.push(0.9);  // +1
      scaleOutput.push(0.8);  // +2
      scaleOutput.push(0.7);  // +3

      const opacity = scrollY.interpolate({
        inputRange,
        outputRange: opacityOutput,
        extrapolate: 'clamp',
      });

      const scale = scrollY.interpolate({
        inputRange,
        outputRange: scaleOutput,
        extrapolate: 'clamp',
      });

      const fontSize = scrollY.interpolate({
        inputRange,
        outputRange: [16, 18, 22, 28, 22, 18, 16],
        extrapolate: 'clamp',
      });

    
      const fontWeight = scrollY.interpolate({
        inputRange: [
          (index - 0.5) * ITEM_HEIGHT,
          index * ITEM_HEIGHT,
          (index + 0.5) * ITEM_HEIGHT,
        ],
        outputRange: [0, 1, 0],
        extrapolate: 'clamp',
      });

      return (
        <Animated.View
          style={[
            styles.itemContainer,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}
        >
          <AnimatedText
            text={data[index]}
            scrollY={scrollY}
            index={index}
            activeColor={activeTextColor}
            inactiveColor={textColor}
          />
        </Animated.View>
      );
    },
    [data, scrollY, textColor, activeTextColor]
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  const keyExtractor = useCallback(
    (_: string, index: number) => `item-${index}`,
    []
  );

  return (
    <View style={[styles.columnContainer, style]}>
   
      <View
        style={[
          styles.selectionLine,
          styles.selectionLineTop,
          { backgroundColor: lineColor },
        ]}
        pointerEvents="none"
      />
      <View
        style={[
          styles.selectionLine,
          styles.selectionLineBottom,
          { backgroundColor: lineColor },
        ]}
        pointerEvents="none"
      />

      <Animated.FlatList
        ref={flatListRef}
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        bounces={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        getItemLayout={getItemLayout}
        contentContainerStyle={{
          paddingTop: topPadding,
          paddingBottom: bottomPadding,
        }}
        initialScrollIndex={
          isLooping
            ? CENTER_REPEAT * baseLength + initialIndex
            : initialIndex
        }
        scrollEventThrottle={16}
      />
    </View>
  );
}


interface AnimatedTextProps {
  text: string;
  scrollY: Animated.Value;
  index: number;
  activeColor: string;
  inactiveColor: string;
}

function AnimatedText({ text, scrollY, index, activeColor, inactiveColor }: AnimatedTextProps) {

  const boldOpacity = scrollY.interpolate({
    inputRange: [
      (index - 0.5) * ITEM_HEIGHT,
      index * ITEM_HEIGHT,
      (index + 0.5) * ITEM_HEIGHT,
    ],
    outputRange: [0, 1, 0],
    extrapolate: 'clamp',
  });

  const regularOpacity = scrollY.interpolate({
    inputRange: [
      (index - 0.5) * ITEM_HEIGHT,
      index * ITEM_HEIGHT,
      (index + 0.5) * ITEM_HEIGHT,
    ],
    outputRange: [1, 0, 1],
    extrapolate: 'clamp',
  });

  const fontSize = scrollY.interpolate({
    inputRange: [
      (index - 3) * ITEM_HEIGHT,
      (index - 2) * ITEM_HEIGHT,
      (index - 1) * ITEM_HEIGHT,
      index * ITEM_HEIGHT,
      (index + 1) * ITEM_HEIGHT,
      (index + 2) * ITEM_HEIGHT,
      (index + 3) * ITEM_HEIGHT,
    ],
    outputRange: [14, 16, 20, 26, 20, 16, 14],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.textWrapper}>
      {/* Regular (inactive) text */}
      <Animated.Text
        style={[
          styles.itemText,
          {
            color: inactiveColor,
            opacity: regularOpacity,
            fontSize,
            fontWeight: '400',
          },
        ]}
      >
        {text}
      </Animated.Text>

      <Animated.Text
        style={[
          styles.itemText,
          styles.itemTextOverlay,
          {
            color: activeColor,
            opacity: boldOpacity,
            fontSize,
            fontWeight: '700',
          },
        ]}
      >
        {text}
      </Animated.Text>
    </View>
  );
}


export function ScrollTimePicker({ onTimeChange }: ScrollTimePickerProps) {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];

  const [hour, setHour] = useState('11');
  const [minute, setMinute] = useState('30');
  const [meridian, setMeridian] = useState('AM');

  useEffect(() => {
    onTimeChange?.({ hour, minute, meridian });
  }, [hour, minute, meridian]);

  const lineColor = theme === 'light' ? '#E0E0E0' : '#3A3A3A';
  const activeTextColor = colors.darkText;
  const inactiveTextColor = colors.lightText;

  return (
    <View style={[styles.container, { backgroundColor: colors.bgLight }]}>
  
      <ScrollColumn
        data={HOURS_DATA}
        baseLength={HOURS_BASE.length}
        initialIndex={HOURS_BASE.indexOf('11')}
        onValueChange={setHour}
        isLooping={true}
        textColor={inactiveTextColor}
        activeTextColor={activeTextColor}
        lineColor={lineColor}
      />


      <ScrollColumn
        data={MINUTES_DATA}
        baseLength={MINUTES_BASE.length}
        initialIndex={MINUTES_BASE.indexOf('30')}
        onValueChange={setMinute}
        isLooping={true}
        textColor={inactiveTextColor}
        activeTextColor={activeTextColor}
        lineColor={lineColor}
      />

      <ScrollColumn
        data={MERIDIANS_DATA}
        baseLength={MERIDIANS_BASE.length}
        initialIndex={0}
        onValueChange={setMeridian}
        isLooping={false}
        textColor={inactiveTextColor}
        activeTextColor={activeTextColor}
        lineColor={lineColor}
        style={styles.meridianColumn}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    height: PICKER_HEIGHT,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    paddingHorizontal: 10,
  },
  columnContainer: {
    width: 80,
    height: PICKER_HEIGHT,
    position: 'relative',
    overflow: 'hidden',
  },
  meridianColumn: {
    marginLeft: 10,
  },
  selectionLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth * 2,
    zIndex: 10,
  },
  selectionLineTop: {
    top: (PICKER_HEIGHT - ITEM_HEIGHT) / 2,
  },
  selectionLineBottom: {
    top: (PICKER_HEIGHT + ITEM_HEIGHT) / 2,
  },
  itemContainer: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWrapper: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    textAlign: 'center',
  },
  itemTextOverlay: {
    position: 'absolute',
  },
});
