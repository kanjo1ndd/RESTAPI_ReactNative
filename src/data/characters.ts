import { Character } from "../types";

let characters: Character[] = [
  {
    id: 1,
    name: "Персонаж 1",
    image: "https://lamcdn.net/lookatme.ru/post_image-image/2E7kO37N4So4ejUUIYCZCA.jpg",
    description:
      "Це повний опис персонажа 1.",
  },
  {
    id: 2,
    name: "Персонаж 2",
    image: "https://pravda.cn.ua/wp-content/uploads/2022/08/image1-1.jpg",
    description:
      "Це детальний опис персонажа 2.",
  },
  {
    id: 3,
    name: "Персонаж 3",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3zYWaMgbcMebws1sbm4SaMVsJG_HjuC6tXA&s",
    description:
      "Персонаж 3",
  },
];

export const getCharacters = async (): Promise<Character[]> => {
  return Promise.resolve(characters);
};

export const addCharacter = async (character: Character): Promise<void> => {
  characters.push(character);
};

export const updateCharacter = async (id: number, updated: Partial<Character>): Promise<void> => {
  characters = characters.map((ch) => (ch.id === id ? { ...ch, ...updated } : ch));
};

export const deleteCharacter = async (id: number): Promise<void> => {
  characters = characters.filter((ch) => ch.id !== id);
};