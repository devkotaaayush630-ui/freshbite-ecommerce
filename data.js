// --- MOCK DATABASE ---

const restaurants = [
    {
        id: 1,
        name: "Spicy Symphony",
        cuisine: "Indian",
        rating: 4.8,
        image: "assets/images/interior1.jpg" 
    },
    {
        id: 2,
        name: "The Rustic Slice",
        cuisine: "Italian",
        rating: 4.6,
        image: "assets/images/interior2.jpg" 
    }
];

const menuItems = [
    {
        id: 101,
        restaurantId: 1,
        name: "Paneer Tikka Masala",
        price: 12.99,
        dietary: ["Veg", "Gluten-Free"],
        description: "Creamy tomato curry with grilled cottage cheese.",
        image: "assets/images/paneer.jpg" 
    },
    {
        id: 102,
        restaurantId: 2,
        name: "Margherita Pizza",
        price: 14.50,
        dietary: ["Veg"],
        description: "Classic pizza with fresh mozzarella and basil.",
        image: "assets/images/pizza.jpg" 
    },
    {
        id: 103,
        restaurantId: 2,
        name: "Classic Cola",
        price: 2.99,
        dietary: ["Veg", "Gluten-Free"],
        description: "Chilled sparkling cola beverage to refresh your day.",
        image: "assets/images/cocacola.jpg" 
    },
    {
        id: 104,
        restaurantId: 1,
        name: "Vegetable Samosa",
        price: 5.50,
        dietary: ["Veg"],
        description: "Crispy pastry filled with spiced potatoes and green peas.",
        image: "assets/images/samosa.jpg" 
    }
];