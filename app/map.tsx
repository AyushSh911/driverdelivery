import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, SafeAreaView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Svg, { Path, Circle, Text as SvgText } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  const router = useRouter();
  const [stops, setStops] = useState([
    { id: 'ORD-882X', address: '142 Neon Blvd', done: false },
    { id: 'ORD-044Z', address: '11 Server Lane', done: false },
    { id: 'ORD-910Y', address: '890 Grid Sector', done: false },
  ]);

  const onBack = () => router.back();

  const markDone = (index: number) => {
    let newStops = [...stops];
    newStops[index].done = true;
    setStops(newStops);
  };

  const allDone = stops.every(s => s.done);
  const currentStopIndex = stops.findIndex(s => !s.done);

  return (
    <View style={styles.container}>
      {/* Top Half: Fake Map Area */}
      <View style={styles.mapArea}>
        <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.8}>
          <Feather name="chevron-left" size={24} color="#fff" />
        </TouchableOpacity>

        <Svg height="100%" width="100%" viewBox="0 0 400 500" style={styles.svgOverlay}>
          <Path d="M200 150 L280 250 L120 350 L250 450" fill="none" stroke="#84cc16" strokeWidth="4" strokeDasharray="8 4" opacity="0.8" />
          
          <Circle cx="200" cy="150" r="8" fill="#84cc16" />
          <Circle cx="200" cy="150" r="24" fill="#84cc16" opacity="0.2" />
          
          <Circle cx="280" cy="250" r="10" fill="black" stroke="#84cc16" strokeWidth="3" />
          <SvgText x="276" y="254" fill="#84cc16" fontSize="12" fontWeight="bold">1</SvgText>
          
          <Circle cx="120" cy="350" r="10" fill="black" stroke="white" strokeWidth="3" />
          <SvgText x="116" y="354" fill="white" fontSize="12" fontWeight="bold">2</SvgText>
          
          <Circle cx="250" cy="450" r="10" fill="black" stroke="white" strokeWidth="3" />
          <SvgText x="246" y="454" fill="white" fontSize="12" fontWeight="bold">3</SvgText>
        </Svg>

        <View style={styles.etaBadge}>
          <Text style={styles.etaText}><Text style={styles.etaHighlight}>12 mins</Text> to next</Text>
        </View>
      </View>

      {/* Bottom Half: Sheet */}
      <View style={styles.sheetContainer}>
        <View style={styles.dragHandleContainer}>
          <View style={styles.dragHandle} />
        </View>

        <View style={styles.sheetHeader}>
          <Text style={styles.sheetTitle}>SEQUENCE</Text>
          <Text style={styles.sheetSubtitle}>Optimized for live traffic</Text>
        </View>

        <ScrollView style={styles.stopsList} contentContainerStyle={styles.stopsListContent} showsVerticalScrollIndicator={false}>
          {stops.map((stop, idx) => {
            const isCurrent = !stop.done && idx === currentStopIndex;
            return (
              <View key={idx} style={[styles.stopCard, stop.done && styles.stopCardDone, isCurrent && styles.stopCardCurrent]}>
                
                <View style={styles.stopCardInner}>
                  <View style={[styles.stopNumberCircle, stop.done ? styles.stopNumberCircleDone : isCurrent ? styles.stopNumberCircleCurrent : styles.stopNumberCirclePending]}>
                    {stop.done ? <Feather name="check" size={16} color="#737373" /> : <Text style={[styles.stopNumberText, isCurrent && styles.stopNumberTextCurrent]}>{idx + 1}</Text>}
                  </View>
                  <View style={styles.stopDetails}>
                    <Text style={[styles.stopId, stop.done && styles.stopIdDone]}>{stop.id}</Text>
                    <Text style={styles.stopAddress}>{stop.address}</Text>
                  </View>
                </View>

                {isCurrent && (
                  <TouchableOpacity style={styles.doneButton} onPress={() => markDone(idx)} activeOpacity={0.8}>
                    <Text style={styles.doneBtnText}>DONE</Text>
                    <Feather name="chevron-right" size={16} color="#404040" style={{ marginTop: 2 }} />
                  </TouchableOpacity>
                )}
              </View>
            );
          })}

          {allDone && (
            <View style={styles.allDoneContainer}>
              <View style={styles.allDoneIconContainer}>
                <Feather name="check-circle" size={40} color="#84cc16" />
              </View>
              <Text style={styles.allDoneTitle}>ROUTE CLEAR</Text>
              <TouchableOpacity style={styles.returnBtn} onPress={onBack} activeOpacity={0.8}>
                <Text style={styles.returnBtnText}>RETURN TO HUB</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#171717' },
  mapArea: {
    height: height * 0.55,
    backgroundColor: '#1a1c1a',
    position: 'absolute', top: 0, left: 0, right: 0,
  },
  svgOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    left: 20, zIndex: 10,
    width: 44, height: 44,
    borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#404040',
  },
  etaBadge: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    right: 20, backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, borderWidth: 1, borderColor: '#404040',
  },
  etaText: { color: '#fff', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  etaHighlight: { color: '#84cc16' },
  sheetContainer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: height * 0.52,
    backgroundColor: '#000',
    borderTopLeftRadius: 32, borderTopRightRadius: 32,
    borderTopWidth: 1, borderTopColor: '#262626',
    shadowColor: '#000', shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.5, shadowRadius: 20, elevation: 20,
  },
  dragHandleContainer: { width: '100%', alignItems: 'center', paddingVertical: 16 },
  dragHandle: { width: 48, height: 6, backgroundColor: '#262626', borderRadius: 3 },
  sheetHeader: { paddingHorizontal: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#171717' },
  sheetTitle: { fontSize: 22, fontWeight: '900', color: '#fff', letterSpacing: -0.5 },
  sheetSubtitle: { fontSize: 14, color: '#737373', fontWeight: '500', marginTop: 4 },
  stopsList: { flex: 1 },
  stopsListContent: { padding: 24, gap: 16 },
  stopCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#171717', borderRadius: 16,
    borderWidth: 1, borderColor: '#262626', padding: 16,
  },
  stopCardDone: { opacity: 0.5, borderColor: '#262626' },
  stopCardCurrent: { borderColor: '#84cc16' },
  stopCardInner: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 16 },
  stopNumberCircle: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  stopNumberCirclePending: { backgroundColor: '#262626' },
  stopNumberCircleCurrent: { backgroundColor: '#84cc16' },
  stopNumberCircleDone: { backgroundColor: '#262626' },
  stopNumberText: { fontWeight: '900', fontSize: 14, color: '#fff' },
  stopNumberTextCurrent: { color: '#000' },
  stopDetails: { flex: 1 },
  stopId: { fontWeight: 'bold', fontSize: 16, color: '#fff' },
  stopIdDone: { color: '#737373', textDecorationLine: 'line-through' },
  stopAddress: { fontSize: 12, color: '#a3a3a3', fontWeight: '500', marginTop: 2 },
  doneButton: {
    flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#262626', paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 12, marginLeft: 12, borderRightWidth: 1, borderRightColor: '#404040'
  },
  doneBtnText: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', color: '#a3a3a3' },
  allDoneContainer: { alignItems: 'center', paddingVertical: 32 },
  allDoneIconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(132, 204, 22, 0.1)', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  allDoneTitle: { color: '#fff', fontWeight: '900', fontSize: 20, textTransform: 'uppercase', marginBottom: 16 },
  returnBtn: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 24, borderWidth: 1, borderColor: '#262626' },
  returnBtnText: { color: '#a3a3a3', fontSize: 14, fontWeight: 'bold' },
});
