import React, { useLayoutEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, ImageBackground } from 'react-native';
import { dataWisata } from '../data/WisataData';
import Ionicons from '@expo/vector-icons/Ionicons'; 

// Komponen Card untuk setiap item di list
const WisataCard = ({ item, navigation }) => (
  <TouchableOpacity 
    style={styles.cardContainer} 
    onPress={() => navigation.navigate('Detail', { wisataItem: item })}
  >
    <ImageBackground 
      source={{ uri: item.gambar }} 
      style={styles.cardImage}
      imageStyle={{ borderRadius: 12 }}
    >
      <View style={styles.overlay} />
      <Text style={styles.cardText}>{item.nama}</Text>
    </ImageBackground>
  </TouchableOpacity>
);

export default function ListScreen({ navigation }) {
    
  // Konfigurasi tombol logout di header kanan
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={{ marginRight: 15 }}
          // Kembali ke Login dan menghapus riwayat halaman
          onPress={() => navigation.replace('Login')} 
        >
          <Ionicons name="log-out-outline" size={24} color="#FFD700" />
        </TouchableOpacity>
      ),
      headerTitleStyle: { color: '#FFD700', fontWeight: 'bold' } // Pastikan judul juga emas
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={dataWisata}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WisataCard item={item} navigation={navigation} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  cardContainer: {
    marginBottom: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    backgroundColor: '#FFF',
  },
  cardImage: {
    width: '100%',
    height: 200,
    justifyContent: 'flex-end',
    padding: 15,
    overflow: 'hidden',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)', // Overlay gelap agar teks terbaca
    borderRadius: 12,
  },
  cardText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
});