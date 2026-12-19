import { create } from "zustand";
import type { CardData } from "../components/card/card";
import { initialCards } from "../mock/mockCard";

type TCardStore = {
  cards: CardData[];
  removeCard: (id: CardData["id"]) => void;
  addCard: (card: CardData) => void;
};

type TUserInfo = {
  nameUser: string;
  descriptionUser: string;
  editUserInfo: (name: string, description: string) => void;
};

export const useCardStore = create<TCardStore>((set) => ({
  cards: initialCards,
  removeCard: (id) =>
    set((state) => ({
      cards: state.cards.filter((item) => item.id !== id),
    })),
  addCard: (card) =>
    set((state) => ({
      cards: [card, ...state.cards],
    })),
}));

export const useUserInfo = create<TUserInfo>((set) => ({
  nameUser: "Жак-Ив Кусто",
  descriptionUser: "Исследователь океана",
  editUserInfo: (name, description) =>
    set(() => ({ nameUser: name, descriptionUser: description })),
}));
