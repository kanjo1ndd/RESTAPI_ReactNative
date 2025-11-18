import { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { updatePost, createPost } from "../src/services/postsService";
import { Post } from "../src/types";

export default function PostForm() {
  const router = useRouter();
  const { id, title: oldTitle, body: oldBody } = useLocalSearchParams();

  const isEdit = !!id;

  const [title, setTitle] = useState(oldTitle ? String(oldTitle) : "");
  const [body, setBody] = useState(oldBody ? String(oldBody) : "");

  const handleSave = async () => {
    const data: Post = { title, body };
    let savedPost: Post;

    if (isEdit) {
      savedPost = await updatePost(Number(id), data);
    } else {
      savedPost = await createPost(data);
    }

    router.replace({
      pathname: "/screens/HomeScreen",
    });
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Title"
        style={{ borderWidth: 1, padding: 8 }}
      />
      <TextInput
        value={body}
        onChangeText={setBody}
        placeholder="Body"
        style={{ borderWidth: 1, padding: 8, marginTop: 12 }}
      />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}