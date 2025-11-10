import { Button, Image, Text, View } from "react-native";
import { Character } from "../../src/types";

type Props = {
  character: Character;
  onEdit: () => void;
  onDelete: () => void;
};

export default function CharacterCard({ character, onEdit, onDelete }: Props) {
  return (
    <View style={{ marginBottom: 16, padding: 10, backgroundColor: "#eee", borderRadius: 10 }}>
      <Image source={{ uri: character.image }} style={{ width: "100%", height: 200, borderRadius: 10 }} />
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{character.name}</Text>
      <Text>{character.description}</Text>
      <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 10 }}>
        <Button title="Edit" onPress={onEdit} />
        <Button title="Delete" color="red" onPress={onDelete} />
      </View>
    </View>
  );
}