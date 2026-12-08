import { Drink } from "../types/Drink";

export const DRINKS: Drink[] = [
  {
    id: "1",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: true,
  },
  {
    id: "2",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: true,
  },
  {
    id: "3",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: true,
  },
  {
    id: "4",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: true,
  },
  {
    id: "5",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: true,
  },
  {
    id: "6",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: false,
  },
  {
    id: "7",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: true,
  },
  {
    id: "8",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: false,
  },
  {
    id: "9",
    name: "Cappuccino",
    category: "Cà phê",
    price: 30000,
    rating: 9.9,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9GNYKTNURg3cIGnYaYMrm4-1rl1YGy7YavJXwSx6kw&s=10",
    isAvailable: true,
  },
];

export const loadDrinks = (): Promise<Drink[]> =>
  new Promise((res) => {
    setTimeout(() => res([...DRINKS]), 800);
  });
