import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, SafeAreaView, Alert, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function OrdersScreen() {
  const router = useRouter();
  const [isOnline, setIsOnline] = useState(true);
  
  const deliveries = [
    { id: 'ORD-882X', name: 'Marcus K.', address: '142 Neon Blvd, Apt 4B', status: 'Pending', priority: true },
    { id: 'ORD-910Y', name: 'Sarah J.', address: '890 Grid Sector, Floor 2', status: 'Pending', priority: false },
    { id: 'ORD-044Z', name: 'Tech Corp', address: '11 Server Lane, Dock 4', status: 'Pending', priority: false },
  ];

  const onOptimize = () => router.push('/map');
  const onDemoAlert = () => Alert.alert('Test', 'Triggered Notification!');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerProfile}>
            <View style={styles.avatar}>
              <Feather name="user" size={20} color="#84cc16" />
            </View>
            <View>
              <Text style={styles.headerName}>Viper Actual</Text>
              <Text style={styles.headerUnit}>Unit 04</Text>
            </View>
          </View>
          
          {/* Toggle */}
          <TouchableOpacity 
            style={[styles.toggleBtn, isOnline ? styles.toggleBtnOnline : styles.toggleBtnOffline]}
            onPress={() => setIsOnline(!isOnline)}
            activeOpacity={0.7}
          >
            <Feather name="power" size={14} color={isOnline ? "#84cc16" : "#737373"} />
            <Text style={[styles.toggleText, isOnline ? styles.toggleTextOnline : styles.toggleTextOffline]}>
              {isOnline ? 'Online' : 'Offline'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Body */}
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
          <View style={styles.queueHeader}>
            <Text style={styles.queueTitle}>ACTIVE QUEUE</Text>
            <Text style={styles.queueCount}>3 Stops</Text>
          </View>

          <View style={styles.cardsContainer}>
            {deliveries.map((order, idx) => (
              <View key={idx} style={styles.card}>
                {order.priority && <View style={styles.priorityRibbon} />}
                
                <View style={styles.cardTopRow}>
                  <View>
                    <Text style={styles.orderId}>{order.id}</Text>
                    <Text style={styles.orderName}>{order.name}</Text>
                  </View>
                  <View style={[styles.statusBadge, order.priority ? styles.statusBadgePriority : styles.statusBadgeNormal]}>
                    <Text style={[styles.statusText, order.priority ? styles.statusTextPriority : styles.statusTextNormal]}>
                      {order.priority ? 'Rush' : order.status}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.addressBox}>
                  <Feather name="map-pin" size={14} color="#737373" style={styles.addressIcon} />
                  <Text style={styles.addressText}>{order.address}</Text>
                </View>
              </View>
            ))}
          </View>
          
          {/* Dev trigger for notification */}
          <TouchableOpacity style={styles.testBtn} onPress={onDemoAlert}>
            <Text style={styles.testBtnText}>[Test: Trigger Notification]</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.optimizeBtn}
            onPress={onOptimize}
            activeOpacity={0.9}
          >
            <Feather name="navigation" size={18} color="#000" style={styles.optimizeIcon}/>
            <Text style={styles.optimizeText}>OPTIMIZE ROUTE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    position: 'relative',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.06,
    paddingBottom: height * 0.03,
    paddingTop: height * 0.02,
    borderBottomWidth: 1,
    borderBottomColor: '#171717',
  },
  headerProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: '#262626',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#84cc16',
  },
  headerName: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 16,
  },
  headerUnit: {
    fontSize: 12,
    color: '#737373',
    fontWeight: '500',
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  toggleBtnOnline: {
    backgroundColor: 'rgba(132, 204, 22, 0.1)',
    borderColor: '#84cc16',
  },
  toggleBtnOffline: {
    backgroundColor: '#171717',
    borderColor: '#404040',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  toggleTextOnline: {
    color: '#84cc16',
  },
  toggleTextOffline: {
    color: '#737373',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingHorizontal: width * 0.06,
    paddingTop: height * 0.03,
    paddingBottom: height * 0.15, // Space for absolute footer
  },
  queueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: height * 0.03,
  },
  queueTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: -0.5,
  },
  queueCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#737373',
  },
  cardsContainer: {
    gap: 16,
  },
  card: {
    backgroundColor: '#171717',
    borderWidth: 1,
    borderColor: '#262626',
    borderRadius: 20,
    padding: 16,
    overflow: 'hidden',
  },
  priorityRibbon: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 64,
    height: 64,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    transform: [{ rotate: '45deg' }],
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  orderId: {
    fontWeight: '900',
    fontSize: 18,
    color: '#fff',
  },
  orderName: {
    color: '#a3a3a3',
    fontWeight: '500',
    fontSize: 14,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusBadgeNormal: {
    backgroundColor: 'rgba(132, 204, 22, 0.1)',
    borderColor: 'rgba(132, 204, 22, 0.3)',
  },
  statusBadgePriority: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statusTextNormal: {
    color: '#84cc16',
  },
  statusTextPriority: {
    color: '#f59e0b',
  },
  addressBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  addressIcon: {
    marginTop: 2,
  },
  addressText: {
    fontSize: 14,
    color: '#d4d4d4',
    fontWeight: '500',
    flex: 1,
  },
  testBtn: {
    marginTop: 32,
    borderWidth: 1,
    borderColor: '#262626',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  testBtnText: {
    color: '#525252',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: width * 0.06,
    paddingBottom: Platform.OS === 'ios' ? width * 0.1 : width * 0.06,
    // Note: React Native doesn't support complex CSS gradients easily without 'expo-linear-gradient',
    // so we use a semi-transparent dark background for the floating feel.
    backgroundColor: 'rgba(0,0,0,0.85)',
  },
  optimizeBtn: {
    backgroundColor: '#84cc16',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    borderRadius: 14,
    gap: 12,
    shadowColor: '#84cc16',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 6,
  },
  optimizeIcon: {
    // Fill effect handled in SVG or similar, but for vector icons color is fine
  },
  optimizeText: {
    color: '#000',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 2,
  },
});
