export interface Dish {
    id: string;
    name: string;
    category: string;
    price: number;
    description: string;
    dietaryTags: string[];
    imageColor: string; // for the 3D placeholder
    imageUrl?: string; // for the real photo
}

export const CATEGORIES = ['All', 'Korean', 'Japanese', 'Chinese', 'Momos', 'Beverages'];

export const MOCK_DISHES: Dish[] = [
    {
        id: '1',
        name: 'Spicy Tteokbokki',
        category: 'Korean',
        price: 12.99,
        description: 'Chewy rice cakes in a fiery, sweet, and savory gochujang sauce with fish cakes.',
        dietaryTags: ['Spicy', 'Dairy-Free'],
        imageColor: '#ef4444',
    },
    {
        id: '2',
        name: 'Tonkotsu Ramen',
        category: 'Japanese',
        price: 15.50,
        description: 'Rich pork broth ramen with chashu pork, soft boiled egg, and wood ear mushrooms.',
        dietaryTags: ['Contains Pork'],
        imageColor: '#fcd34d',
    },
    {
        id: '3',
        name: 'Mapo Tofu',
        category: 'Chinese',
        price: 13.99,
        description: 'Soft tofu set in a spicy chili and bean-based sauce, topped with minced pork.',
        dietaryTags: ['Spicy'],
        imageColor: '#b91c1c',
    },
    {
        id: '4',
        name: 'Steamed Chicken Momos',
        category: 'Momos',
        price: 9.99,
        description: 'Delicate steamed dumplings filled with spiced ground chicken. Served with homemade chili chutney.',
        dietaryTags: ['Dairy-Free'],
        imageColor: '#facc15',
    },
    {
        id: '5',
        name: 'Matcha Boba Latte',
        category: 'Beverages',
        price: 6.50,
        description: 'Premium Uji matcha layered over milk with chewy brown sugar boba pearls.',
        dietaryTags: ['Vegetarian', 'Contains Dairy'],
        imageColor: '#86efac',
    },
    {
        id: '6',
        name: 'Kimchi Fried Rice',
        category: 'Korean',
        price: 14.00,
        description: 'Classic fried rice made with tangy, aged kimchi, topped with a fried egg.',
        dietaryTags: ['Vegetarian', 'Spicy'],
        imageColor: '#f97316',
    },
    {
        id: '7',
        name: 'Pork Soup Dumplings (Xiao Long Bao)',
        category: 'Chinese',
        price: 11.50,
        description: 'Steamed buns filled with savory pork meatball and rich, hot soup broth.',
        dietaryTags: ['Contains Pork'],
        imageColor: '#e5e7eb',
    }
];
