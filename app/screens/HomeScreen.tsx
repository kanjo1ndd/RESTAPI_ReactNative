import { useEffect, useState } from "react";
import { View, Text, Button, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import CharacterCard from "../components/CharacterCard";
import { getCharacters, deleteCharacter } from "../../src/data/characters";
import { Character } from "../../src/types";

export default function HomeScreen() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const router = useRouter();

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    const data = await getCharacters();
    setCharacters(data);
  };

  const handleDelete = async (id: number) => {
    await deleteCharacter(id);
    loadCharacters();
  };

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 20 }}>
        Каталог персонажів
      </Text>

      {characters.map((char) => (
        <CharacterCard
          key={char.id}
          character={char}
          onEdit={() => router.push(`/screens/CharacterForm?id=${char.id}`)}
          onDelete={() => handleDelete(char.id)}
        />
      ))}

      <View style={{ marginTop: 20, marginBottom: 50 }}>
        <Button title="Додати персонажа" onPress={() => router.push("/screens/CharacterForm")} />
      </View>
    </ScrollView>
  );
}