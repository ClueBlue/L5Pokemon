import React from 'react';
import { StyleSheet, Text, View, SectionList, TouchableOpacity, Image, StatusBar, Alert } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

const datasource = [
  {
    title: "Earth",
    data: [
      { key: 'Bulbasaur', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_1-2x.png' },
      { key: 'Ivysaur', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_2-2x.png' },
      { key: 'Venusaur', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_3-2x.png' }
    ]
  },
  {
    title: "Fire",
    data: [
      { key: 'Charmander', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_4-2x.png' },
      { key: 'Charmeleon', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_5-2x.png' },
      { key: 'Charizard', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_6-2x.png' },
    ]
  },
  {
    title: "Water",
    data: [
      { key: 'Squirtle', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_7-2x.png' },
      { key: 'Wartortle', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_8-2x.png' },
      { key: 'Blastoise', image: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_9-2x.png' },
    ]
  }
];

const sectionIcons = { Earth: 'tree', Fire: 'fire', Water: 'water' };
const sectionIconColors = { Earth: '#228B22', Fire: '#FF4500', Water: '#1E90FF' };

const renderItem = ({ item }) => (
  <TouchableOpacity
    style={styles.itemContainer}
    onPress={() => Alert.alert(item.key, 'You clicked this Pokemon!')}
  >
    <View style={styles.itemContent}>
      <Text style={styles.itemText}>{item.key}</Text>
      <Image
        source={{ uri: item.image }}
        style={styles.pokemonImage}
        resizeMode="contain"
      />
    </View>
  </TouchableOpacity>
);

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.topHeader}>
        <Text style={styles.title}>Pokemon Gallery</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>Add Pokemon</Text>
        </TouchableOpacity>
      </View>

      {/* Large box container for the lists */}
      <View style={styles.listContainer}>
        <SectionList
          sections={datasource}
          renderItem={renderItem}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.sectionContent}
          renderSectionHeader={({ section: { title } }) => (
            <View style={[
              styles.headerBox,
              title === "Earth" ? { backgroundColor: "#A3D977" } :
              title === "Fire" ? { backgroundColor: "#FFAB76" } :
              { backgroundColor: "#76C7FF" }
            ]}>
              <View style={styles.headerContent}>
                <FontAwesome6
                  name={sectionIcons[title]}
                  size={24}
                  color={sectionIconColors[title]}
                  style={{ marginRight: 10 }}
                />
                <Text style={styles.headerText}>{title}</Text>
              </View>
            </View>
          )}
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#D2B48C', paddingTop: 50 },

  topHeader: { paddingHorizontal: 16, marginBottom: 20 },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'yellow',
    textShadowColor: 'blue',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 4,
    fontStyle: 'casual',
    marginBottom: 8
  },
  addButton: {
    marginTop: 5,
    backgroundColor: 'lightblue',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 5,
    borderWidth: 3,
    borderColor: "black"
  },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },

  listContainer: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#FFEFD5',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },

  sectionContent: { paddingBottom: 20 },

  headerBox: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 3,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2
  },

  itemContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderWidth: 3,
    borderColor: 'grey',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3

  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  itemText: { fontSize: 18, fontWeight: '600', color: '#333' },
  pokemonImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
    marginLeft: 12
  }
});
