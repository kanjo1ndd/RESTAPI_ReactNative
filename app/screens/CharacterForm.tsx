import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { addCharacter, getCharacters, updateCharacter } from "../../src/data/characters";
import { Character } from "../../src/types";

export default function CharacterForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (id) {
      getCharacters().then((chars) => {
        const ch = chars.find((c) => c.id === Number(id));
        if (ch) {
          setName(ch.name);
          setDescription(ch.description);
          setImage(ch.image);
        }
      });
    }
  }, [id]);

  const handleSave = async () => {
    if (id) {
      await updateCharacter(Number(id), { name, description, image });
    } else {
      const newCharacter: Character = {
        id: Date.now(),
        name,
        description,
        image,
      };
      await addCharacter(newCharacter);
    }
    router.back();
  };

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, marginBottom: 8 }}>{id ? "Edit Character" : "Add Character"}</Text>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderWidth: 1, marginBottom: 8, padding: 8 }} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={{ borderWidth: 1, marginBottom: 8, padding: 8 }} />
      <TextInput placeholder="Image URL" value={image} onChangeText={setImage} style={{ borderWidth: 1, marginBottom: 8, padding: 8 }} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}