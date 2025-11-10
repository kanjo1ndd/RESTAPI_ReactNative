import { Stack } from "expo-router";

export default function App() {
  return (
    <Stack>
      <Stack.Screen name="screens/HomeScreen" options={{ title: "Characters" }} />
      <Stack.Screen name="screens/CharacterForm" options={{ title: "Form" }} />
    </Stack>
  );
}