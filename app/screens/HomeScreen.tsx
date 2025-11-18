import { useEffect, useState } from "react";
import { View, Text, Button, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { getPosts } from "../../src/services/postsService";
import { Post } from "../../src/types";

export default function HomeScreen() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    getPosts().then(setPosts);
  }, []);

  const handleEdit = (post: Post) => {
    router.push({
      pathname: "/PostForm",
      params: { id: post.id, title: post.title, body: post.body }
    });
  };

  const handlePostUpdated = (updatedPost: Post) => {
    setPosts(prev => prev.map(p => p.id === updatedPost.id ? updatedPost : p));
  };

  return (
    <ScrollView style={{ padding: 16 }}>
      {posts.map(post => (
        <View key={post.id} style={{ marginBottom: 20, borderWidth: 1, padding: 10 }}>
          <Text style={{ fontWeight: "bold" }}>{post.title}</Text>
          <Text>{post.body}</Text>
          <Button title="Edit" onPress={() => handleEdit(post)} />
        </View>
      ))}
    </ScrollView>
  );
}