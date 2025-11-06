import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Character } from "../types";

type Props = {
  character: Character;
  onPress: () => void;
};

export default function CharacterCard({ character, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <Text style={styles.name}>{character.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 10,
    margin: 8,
    alignItems: "center",
    width: 150,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  name: {
    marginTop: 8,
    fontWeight: "bold",
    textAlign: "center",
  },
});