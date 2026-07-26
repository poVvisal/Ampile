export interface MenuItem {
  name: string;
  price: string;
  category: string;
  description: string;
}

export const menuItems: MenuItem[] = [
  {
    name: "Kuy Teav",
    price: "$3",
    category: "Soup",
    description: "Pork bone broth with rice noodles, fresh herbs, and crispy shallots.",
  },
  {
    name: "Grilled Fish Pla",
    price: "$5",
    category: "Grilled",
    description: "Whole fish grilled over charcoal, served with fresh greens and dipping sauce.",
  },
  {
    name: "Vegetable Hot Pot",
    price: "$2.50",
    category: "Soup",
    description: "Simmered mixed vegetables in a light savoury broth.",
  },
];
