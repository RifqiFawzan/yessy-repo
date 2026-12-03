import { MenuFlipbook, type MenuSection } from "@/components/menu-flipbook";

// Ordered to follow a natural dining progression from start to finish:
// Starters -> Seafood & Mains -> Local Classics -> Dessert -> Cold & Hot Drinks
const senggigiMenu: MenuSection[] = [
  {
    category: "Appetizer",
    items: [
      { name: "Spring Roll", price: "IDR 35k" },
      { name: "Garlic Bread", price: "IDR 35k" },
      { name: "French Fries", price: "IDR 35k" },
      { name: "Vegetables Soup", price: "IDR 30k" },
      {
        name: "Papaya Salad",
        description: "Green papaya, lime, garlic, tomato, long beans",
        price: "IDR 35k",
      },
      {
        name: "Sweet Papaya Salad",
        description: "Sweet papaya, palm sugar, lime, onion, garlic",
        price: "IDR 35k",
      },
      {
        name: "Thai Beef Salad",
        description: "Minced beef, lettuce, carrot, cucumber, tomato, palm sugar, garlic",
        price: "IDR 35k",
      },
    ],
  },
  {
    category: "Seafood Specialities",
    note: "Served with rice or french fries",
    items: [
      { name: "Crispy Fried Shrimp", price: "IDR 125k" },
      { name: "Crispy Fried Squid", price: "IDR 135k" },
      {
        name: "Whole Fish - Small",
        description: "Sauce choice: Garlic, Sweet Sour, Ginger, Spicy Sauce, or Yessy Sauce",
        price: "IDR 150k",
      },
      {
        name: "Whole Fish - Medium",
        description: "Sauce choice: Garlic, Sweet Sour, Ginger, Spicy Sauce, or Yessy Sauce",
        price: "IDR 300k",
      },
      {
        name: "Whole Fish - Large",
        description: "Sauce choice: Garlic, Sweet Sour, Ginger, Spicy Sauce, or Yessy Sauce",
        price: "IDR 350k",
      },
      {
        name: "Grilled Fish Fillet",
        description: "Garlic, Sweet Sour, Ginger, Spicy Sauce, or Yessy Sauce",
        price: "IDR 150k",
      },
      { name: "Fresh King Prawn", price: "IDR 350k" },
      { name: "Fresh Tiger Prawn", price: "IDR 250k" },
      { name: "Fresh Jumbo Prawn", price: "IDR 380k" },
      {
        name: "Mixed Seafood",
        description: "Squid, prawn, mussel",
        price: "IDR 550k",
      },
    ],
  },
  {
    category: "Main Courses",
    note: "Served with plain rice or french fries",
    items: [
      {
        name: "Cashew Chicken",
        description: "Sliced chicken with roasted local cashew nut, green onion, red and green peppers",
        price: "IDR 95k",
      },
      {
        name: "Beef Cashew",
        description: "Sliced beef with roasted local cashew nut, green onion, red and green peppers",
        price: "IDR 100k",
      },
      { name: "Chicken Sweet Sour", price: "IDR 100k" },
      {
        name: "Seafood Tempura",
        description: "Mixed seafood dipped in flour batter and fried",
        price: "IDR 90k",
      },
      {
        name: "Tofu With Vegetables",
        description: "Tofu with carrots, broccoli, sugar snaps, string beans, bean sprout, paprika, green onion, red chilli, and garlic",
        price: "IDR 80k",
      },
      { name: "Tenderloin Steak", price: "IDR 175k" },
      { name: "Chicken Steak", price: "IDR 150k" },
    ],
  },
  {
    category: "Lombok Traditional Foods",
    items: [
      {
        name: "Ayam Taliwang (Grilled or Fried)",
        description: "Whole local grilled or fried chicken served with traditional spicy Taliwang sauce",
        price: "IDR 85k",
      },
      {
        name: "Tempe Goreng",
        description: "Deep-fried soybean tempe served with spicy local sauce",
        price: "IDR 25k",
      },
      {
        name: "Tahu Goreng",
        description: "Fried tofu served with Yessy sauce",
        price: "IDR 25k",
      },
      {
        name: "Pelecing Kangkung",
        description: "Boiled water spinach, bean sprouts, and peanut served with spicy sauce",
        price: "IDR 25k",
      },
      { name: "Plain Rice", price: "IDR 10k" },
    ],
  },
  {
    category: "Indonesian Foods",
    items: [
      {
        name: "Nasi Goreng Vegetables",
        description: "Fried rice with carrot, green bean, and broccoli",
        price: "IDR 50k",
      },
      {
        name: "Nasi Goreng Seafood",
        description: "Fried rice with shrimp and vegetables",
        price: "IDR 50k",
      },
      {
        name: "Nasi Goreng Special",
        description: "Fried rice with chicken, mixed vegetables, fried egg, and shrimp cracker",
        price: "IDR 50k",
      },
      {
        name: "Mie Goreng Vegetables",
        description: "Fried noodles with vegetables",
        price: "IDR 50k",
      },
      {
        name: "Mie Goreng Seafood",
        description: "Fried noodles with shrimp and vegetables",
        price: "IDR 50k",
      },
      {
        name: "Mie Goreng Special",
        description: "Fried noodles with chicken, mixed vegetables, fried egg, and kerupuk",
        price: "IDR 50k",
      },
      {
        name: "Cha Kangkung",
        description: "Stir-fried water spinach with tomato, red chilli, onion, and garlic",
        price: "IDR 30k",
      },
      {
        name: "Cap Cay Seafood",
        description: "Fried mixed vegetables with fish and squid",
        price: "IDR 50k",
      },
      {
        name: "Cap Cay Vegetables",
        description: "Fried mixed vegetables with tomato sauce, oyster sauce, and sesame oil",
        price: "IDR 50k",
      },
      {
        name: "Sate Ayam",
        description: "Chicken satay",
        price: "IDR 90k",
      },
    ],
  },
  {
    category: "Dessert",
    items: [
      { name: "One Scoop Vanilla Ice Cream", price: "IDR 30k" },
      { name: "One Scoop Chocolate Ice Cream", price: "IDR 30k" },
      { name: "One Scoop Strawberry Ice Cream", price: "IDR 30k" },
      {
        name: "Mixed Ice Cream",
        description: "Vanilla, chocolate, strawberry",
        price: "IDR 60k",
      },
      { name: "Mixed Fruit Platter", price: "IDR 35k" },
      {
        name: "Pisang Goreng",
        description: "Fried banana served with honey",
        price: "IDR 35k",
      },
    ],
  },
  {
    category: "Mocktail",
    items: [
      {
        name: "Fruit Punch",
        description: "Orange juice, lemon juice, pineapple juice, grenadine, soda water",
        price: "IDR 35k",
      },
      {
        name: "B & P Colada",
        description: "Banana, pineapple, coconut milk",
        price: "IDR 35k",
      },
      {
        name: "Milk Shake",
        description: "Vanilla, strawberry, chocolate, or coconut",
        price: "IDR 35k",
      },
      {
        name: "Soda Gembira",
        description: "Milk, grenadine, soda water",
        price: "IDR 35k",
      },
      {
        name: "Lemon Squash",
        description: "Lemon juice, simple syrup, soda water",
        price: "IDR 35k",
      },
    ],
  },
  {
    category: "Fresh Fruit Juice",
    items: [
      {
        name: "Banana / Papaya / Pineapple Juice",
        description: "Choice of fresh banana, papaya, or pineapple juice",
        price: "IDR 30k",
      },
      { name: "Mixed Juice", price: "IDR 30k" },
      {
        name: "Watermelon / Honey Melon Juice",
        description: "Choice of fresh watermelon or honey melon juice",
        price: "IDR 30k",
      },
      {
        name: "Carrot / Tomato Juice",
        description: "Choice of fresh carrot or tomato juice",
        price: "IDR 30k",
      },
      {
        name: "Orange / Lemon Juice",
        description: "Choice of fresh orange or lemon juice",
        price: "IDR 30k",
      },
      { name: "Mango Juice (Seasonal)", price: "IDR 30k" },
      { name: "Avocado Juice (Seasonal)", price: "IDR 30k" },
      { name: "Ice Tea", price: "IDR 15k" },
      {
        name: "Es Kelapa Muda",
        description: "Slices of young coconut with red syrup",
        price: "IDR 25k",
      },
      {
        name: "Kelapa Batok",
        description: "Whole coconut",
        price: "IDR 35k",
      },
    ],
  },
  {
    category: "Beverages",
    items: [
      { name: "Sprite", price: "IDR 25k" },
      { name: "Soda Water", price: "IDR 25k" },
      { name: "Tonic Water", price: "IDR 25k" },
      { name: "Coke (Original or Zero)", price: "IDR 25k" },
      { name: "Small Water", price: "IDR 15k" },
      { name: "Large Water", price: "IDR 25k" },
    ],
  },
  {
    category: "Hot Beverages",
    items: [
      { name: "Lombok Coffee", price: "IDR 15k" },
      { name: "Coffee With Milk", price: "IDR 25k" },
      { name: "Hot Lemon Tea", price: "IDR 35k" },
      { name: "Hot Ginger Tea", price: "IDR 35k" },
      { name: "Hot Tea", price: "IDR 15k" },
      { name: "Traditional Malay Tea", price: "IDR 30k" },
      { name: "Hot Orange", price: "IDR 25k" },
      { name: "Hot Lemon", price: "IDR 25k" },
      { name: "Orange Tea", price: "IDR 25k" },
    ],
  },
];

export default function MenuFlipbookPage() {
  return (
    <MenuFlipbook
      menuData={senggigiMenu}
      locationName="Senggigi"
      coverSubtitle="Fine Dining & Lombok Classics"
      backCoverLocation="Senggigi, Lombok"
      backHref="/senggigi"
      backLabel="Back to Yessy Senggigi"
      otherMenuHref="/menu-flipbook-2"
      otherMenuLabel="Switch to Tanjung Bias Menu"
      taxNote="All prices are subject to 10% government tax."
    />
  );
}
