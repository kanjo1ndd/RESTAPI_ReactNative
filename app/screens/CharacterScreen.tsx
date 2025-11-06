import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../App";
import { characters } from "../data/characters";

type CharacterScreenRouteProp = RouteProp<RootStackParamList, "Character">;

type Props = {
  route: CharacterScreenRouteProp;
};

export default function CharacterScreen({ route }: Props) {
  const { characterId } = route.params;
  const character = characters.find((c) => c.id === characterId);

  if (!character) {
    return (
      <View style={styles.container}>
        <Text>Персонаж не знайдений</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <Text style={styles.name}>{character.name}</Text>
      <Text style={styles.description}>{character.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 10,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
  },
});