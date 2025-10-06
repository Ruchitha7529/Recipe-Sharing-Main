import { createContext, useContext, useState, useEffect } from 'react';

const RecipeContext = createContext(null);

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within RecipeProvider');
  }
  return context;
};

const initialCategories = [
  { id: '1', name: 'Breakfast', description: 'Start your day with delicious breakfast recipes' },
  { id: '2', name: 'Lunch', description: 'Quick and satisfying lunch ideas' },
  { id: '3', name: 'Dinner', description: 'Hearty dinner recipes for the whole family' },
  { id: '4', name: 'Desserts', description: 'Sweet treats and delicious desserts' },
  { id: '5', name: 'Appetizers', description: 'Perfect starters for any occasion' },
  { id: '6', name: 'Beverages', description: 'Refreshing drinks and beverages' },
  { id: '7', name: 'Salads', description: 'Fresh and healthy salad recipes' },
  { id: '8', name: 'Soups', description: 'Warm and comforting soup recipes' }
];

// Minimal initial recipes for testing
const minimalRecipes = [
  {
    id: 'b1',
    title: 'Classic Pancakes',
    description: 'Fluffy, golden pancakes perfect for a weekend breakfast',
    categoryId: '1',
    difficulty: 'easy',
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800',
    ingredients: ['2 cups flour', '2 eggs', '1 3/4 cups milk'],
    instructions: ['Mix ingredients', 'Cook on griddle', 'Serve hot'],
    youtubeUrl: 'https://www.youtube.com/watch?v=UZLHQ4gQMF0',
    nutrition: { calories: 320, protein: 9, carbs: 45, fat: 11 },
    rating: 4.8,
    reviewCount: 342,
    isPublished: true,
    authorId: 'admin',
    views: 1250,
    createdAt: new Date('2024-01-15').toISOString(),
    updatedAt: new Date('2024-01-15').toISOString()
  },
  {
    id: 'i1',
    title: 'Masala Dosa',
    description: 'Crispy South Indian crepe filled with spiced potato filling',
    categoryId: '1',
    difficulty: 'medium',
    prepTime: 30,
    cookTime: 20,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800',
    ingredients: [
      '1 cup rice',
      '1/3 cup urad dal',
      '2 potatoes, boiled and mashed',
      '1 onion, finely chopped',
      '1 tsp mustard seeds',
      '1 tsp cumin seeds',
      'Curry leaves',
      '2 green chilies, chopped',
      'Salt to taste',
      'Oil for cooking'
    ],
    instructions: [
      'Soak rice and urad dal for 4-6 hours, grind to batter',
      'Ferment overnight',
      'For filling: heat oil, add mustard seeds, cumin, curry leaves',
      'Add onions, chilies, cook until soft',
      'Add potatoes, salt, mix well',
      'Heat dosa pan, pour batter, spread thin',
      'Cook until golden, add filling, fold and serve'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=9U9iRGQK8vU',
    nutrition: { calories: 285, protein: 8, carbs: 55, fat: 4, fiber: 5, sugar: 3, sodium: 420 },
    rating: 4.7,
    reviewCount: 456,
    isPublished: true,
    authorId: 'admin',
    views: 890,
    createdAt: new Date('2024-01-22').toISOString(),
    updatedAt: new Date('2024-01-22').toISOString()
  },
  {
    id: 'i2',
    title: 'Butter Chicken',
    description: 'Rich and creamy Indian curry with tender chicken in tomato-based sauce',
    categoryId: '3',
    difficulty: 'medium',
    prepTime: 20,
    cookTime: 40,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae391?w=800',
    ingredients: [
      '500g chicken breast, cubed',
      '2 tbsp butter',
      '1 onion, finely chopped',
      '2 tsp ginger-garlic paste',
      '2 tsp red chili powder',
      '1 tsp turmeric',
      '1 tsp garam masala',
      '1 cup tomato puree',
      '1/2 cup cream',
      '2 tbsp oil',
      'Salt to taste',
      'Fresh cilantro for garnish'
    ],
    instructions: [
      'Marinate chicken with red chili powder, turmeric, salt for 30 minutes',
      'Heat oil, cook chicken until browned, set aside',
      'In same pan, add butter, onions, cook until golden',
      'Add ginger-garlic paste, cook for 2 minutes',
      'Add garam masala, cook for 1 minute',
      'Add tomato puree, cook until oil separates',
      'Add cream, mix well',
      'Add chicken back, simmer for 10 minutes',
      'Garnish with cilantro, serve with rice or naan'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=8OSxJK4_VzI',
    nutrition: { calories: 385, protein: 32, carbs: 12, fat: 24, fiber: 2, sugar: 8, sodium: 680 },
    rating: 4.9,
    reviewCount: 723,
    isPublished: true,
    authorId: 'admin',
    views: 1456,
    createdAt: new Date('2024-01-23').toISOString(),
    updatedAt: new Date('2024-01-23').toISOString()
  },
  {
    id: 'i3',
    title: 'Chicken Biryani',
    description: 'Fragrant basmati rice dish with spiced chicken and caramelized onions',
    categoryId: '2',
    difficulty: 'hard',
    prepTime: 45,
    cookTime: 60,
    servings: 6,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800',
    ingredients: [
      '500g basmati rice',
      '500g chicken, cut into pieces',
      '2 onions, thinly sliced',
      '2 tomatoes, chopped',
      '2 tbsp ginger-garlic paste',
      '1 cup yogurt',
      '2 tsp red chili powder',
      '1 tsp turmeric',
      '2 tsp biryani masala',
      '4 cloves',
      '2 cinnamon sticks',
      '4 cardamom pods',
      'Saffron strands',
      '1/2 cup milk',
      'Fresh mint and cilantro',
      'Fried onions for garnish',
      'Boiled eggs (optional)'
    ],
    instructions: [
      'Soak rice for 30 minutes, boil with whole spices until 70% cooked',
      'Marinate chicken with yogurt, ginger-garlic paste, spices for 1 hour',
      'Fry onions until golden, set aside half for garnish',
      'Cook chicken with remaining onions and tomatoes until tender',
      'Layer rice and chicken mixture in a pot',
      'Add saffron milk, fried onions, herbs',
      'Cover and cook on low heat (dum) for 20-25 minutes',
      'Serve hot with raita and boiled eggs'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=8yO6z9Vd9xE',
    nutrition: { calories: 420, protein: 28, carbs: 58, fat: 12, fiber: 4, sugar: 6, sodium: 520 },
    rating: 4.8,
    reviewCount: 892,
    isPublished: true,
    authorId: 'admin',
    views: 1980,
    createdAt: new Date('2024-01-24').toISOString(),
    updatedAt: new Date('2024-01-24').toISOString()
  },
  {
    id: 'i4',
    title: 'Paneer Tikka',
    description: 'Marinated paneer cubes grilled to perfection with vegetables',
    categoryId: '5',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800',
    ingredients: [
      '200g paneer, cubed',
      '1 bell pepper, cubed',
      '1 onion, cubed',
      '1/2 cup yogurt',
      '1 tbsp ginger-garlic paste',
      '1 tsp red chili powder',
      '1 tsp garam masala',
      '1 tsp turmeric',
      '1 tsp cumin powder',
      '2 tbsp oil',
      'Lemon wedges for serving',
      'Chat masala for sprinkling'
    ],
    instructions: [
      'Mix yogurt with all spices and ginger-garlic paste',
      'Add paneer and vegetables, marinate for 30 minutes',
      'Thread onto skewers',
      'Grill or bake at 200°C for 15-20 minutes',
      'Brush with oil while cooking',
      'Serve hot with lemon wedges and chat masala'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=6KJ8X2a9WKA',
    nutrition: { calories: 245, protein: 14, carbs: 12, fat: 16, fiber: 3, sugar: 6, sodium: 380 },
    rating: 4.6,
    reviewCount: 567,
    isPublished: true,
    authorId: 'admin',
    views: 1123,
    createdAt: new Date('2024-01-25').toISOString(),
    updatedAt: new Date('2024-01-25').toISOString()
  },
  {
    id: 'i5',
    title: 'Gulab Jamun',
    description: 'Soft milk dumplings soaked in rose-flavored sugar syrup',
    categoryId: '4',
    difficulty: 'medium',
    prepTime: 20,
    cookTime: 30,
    servings: 8,
    imageUrl: 'https://images.unsplash.com/photo-1605191602005-7e9c8b4b8c9e?w=800',
    ingredients: [
      '1 cup milk powder',
      '1/4 cup all-purpose flour',
      '1/4 tsp baking soda',
      '2 tbsp ghee',
      '1/4 cup milk (approximately)',
      '2 cups sugar',
      '2 cups water',
      '4-5 cardamom pods',
      'Few saffron strands',
      'Rose essence (optional)',
      'Oil for frying'
    ],
    instructions: [
      'Mix milk powder, flour, baking soda, ghee',
      'Add milk gradually to form soft dough',
      'Knead well, let rest for 10 minutes',
      'Make small balls, ensure no cracks',
      'Heat oil to medium, fry balls until golden',
      'For syrup: boil water, sugar, cardamom, saffron',
      'Add fried balls to warm syrup',
      'Let soak for 2-3 hours before serving'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=JYdJcX3Z6Eo',
    nutrition: { calories: 185, protein: 3, carbs: 38, fat: 4, fiber: 0, sugar: 32, sodium: 45 },
    rating: 4.9,
    reviewCount: 634,
    isPublished: true,
    authorId: 'admin',
    views: 1567,
    createdAt: new Date('2024-01-26').toISOString(),
    updatedAt: new Date('2024-01-26').toISOString()
  },
  {
    id: 'in1',
    title: 'Butter Chicken',
    description: 'Rich and creamy Indian butter chicken with tender chicken pieces',
    categoryId: '3',
    difficulty: 'Medium',
    prepTime: 20,
    cookTime: 40,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe',
    ingredients: [
      '1 lb chicken breast, cubed',
      '1 cup yogurt',
      '2 tbsp lemon juice',
      '2 tsp red chili powder',
      '1 tsp turmeric',
      '2 tsp garam masala',
      '1 tsp cumin',
      '4 garlic cloves, minced',
      '1 inch ginger, grated',
      '4 tbsp butter',
      '1 large onion, finely chopped',
      '2 cups tomato puree',
      '1 cup heavy cream',
      'Salt to taste',
      'Fresh cilantro for garnish'
    ],
    instructions: [
      'Marinate chicken with yogurt, lemon juice, chili powder, turmeric, and half the garam masala for 30 minutes',
      'Heat 2 tbsp butter in a pan and cook marinated chicken until browned. Set aside',
      'In the same pan, add remaining butter and sauté onions until golden',
      'Add garlic, ginger, cumin, and remaining garam masala. Cook for 2 minutes',
      'Add tomato puree and cook until oil separates',
      'Add cream and simmer for 5 minutes',
      'Add cooked chicken and simmer for 10-15 minutes',
      'Garnish with cilantro and serve with naan or rice'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=4K3K5i2Jh7E',
    nutrition: {
      calories: 485,
      protein: 32,
      carbs: 15,
      fat: 35,
      fiber: 3,
      sugar: 8,
      sodium: 620
    },
    rating: 4.9,
    reviewCount: 1245,
    isPublished: true,
    authorId: 'admin',
    views: 5680,
    createdAt: new Date('2024-02-15').toISOString(),
    updatedAt: new Date('2024-02-15').toISOString()
  },
  {
    id: 'in2',
    title: 'Paneer Tikka Masala',
    description: 'Spicy and flavorful paneer tikka in rich masala sauce',
    categoryId: '3',
    difficulty: 'Medium',
    prepTime: 25,
    cookTime: 30,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b',
    ingredients: [
      '14 oz paneer, cubed',
      '1 cup yogurt',
      '2 tsp red chili powder',
      '1 tsp turmeric',
      '2 tsp garam masala',
      '1 tsp cumin powder',
      '1 tsp coriander powder',
      '3 garlic cloves, minced',
      '1 inch ginger, grated',
      '3 tbsp oil',
      '1 large onion, finely chopped',
      '2 cups tomato puree',
      '1 cup heavy cream',
      'Salt to taste',
      'Fresh cilantro for garnish'
    ],
    instructions: [
      'Mix yogurt with half the spices, garlic, and ginger for marinade',
      'Add paneer cubes to marinade and refrigerate for 30 minutes',
      'Heat 1 tbsp oil and shallow fry paneer until golden. Set aside',
      'In the same pan, add remaining oil and sauté onions until golden',
      'Add remaining spices and cook for 2 minutes',
      'Add tomato puree and cook until oil separates',
      'Add cream and simmer for 5 minutes',
      'Add fried paneer and simmer for 5-7 minutes',
      'Garnish with cilantro and serve hot'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=JYwUzSsQXgI',
    nutrition: {
      calories: 425,
      protein: 22,
      carbs: 18,
      fat: 32,
      fiber: 4,
      sugar: 9,
      sodium: 580
    },
    rating: 4.8,
    reviewCount: 987,
    isPublished: true,
    authorId: 'admin',
    views: 4230,
    createdAt: new Date('2024-02-15').toISOString(),
    updatedAt: new Date('2024-02-15').toISOString()
  },
  {
    id: 'in3',
    title: 'Chicken Biryani',
    description: 'Aromatic basmati rice dish with tender chicken and spices',
    categoryId: '3',
    difficulty: 'Hard',
    prepTime: 30,
    cookTime: 60,
    servings: 6,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03246963d96c',
    ingredients: [
      '2 lbs chicken, cut into pieces',
      '2 cups basmati rice',
      '4 cups water',
      '4 onions, thinly sliced',
      '4 tomatoes, chopped',
      '4 green chilies, slit',
      '2 tbsp ginger-garlic paste',
      '2 tsp red chili powder',
      '1 tsp turmeric',
      '2 tsp biryani masala',
      '1 cup yogurt',
      '1/2 cup oil',
      '1/4 cup ghee',
      'Saffron strands (optional)',
      'Fresh mint and cilantro',
      '4 boiled eggs (optional)',
      'Fried onions for garnish'
    ],
    instructions: [
      'Marinate chicken with yogurt, ginger-garlic paste, and half the spices for 1 hour',
      'Soak rice for 30 minutes, then cook until 70% done. Drain and set aside',
      'Heat oil and ghee, fry half the onions until golden',
      'Add marinated chicken and cook until almost done',
      'Add tomatoes, remaining spices, and green chilies. Cook until oil separates',
      'Layer half the rice, then chicken masala, then remaining rice',
      'Add saffron dissolved in milk, fried onions, and herbs',
      'Cover tightly and cook on low heat (dum) for 20-25 minutes',
      'Serve hot with raita and boiled eggs'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=8OTI9GJ9XKQ',
    nutrition: {
      calories: 520,
      protein: 28,
      carbs: 45,
      fat: 28,
      fiber: 3,
      sugar: 6,
      sodium: 450
    },
    rating: 4.9,
    reviewCount: 1654,
    isPublished: true,
    authorId: 'admin',
    views: 7890,
    createdAt: new Date('2024-02-15').toISOString(),
    updatedAt: new Date('2024-02-15').toISOString()
  },
  {
    id: 'in4',
    title: 'Masala Dosa',
    description: 'Crispy South Indian crepe filled with spiced potato filling',
    categoryId: '1',
    difficulty: 'Medium',
    prepTime: 45,
    cookTime: 15,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc',
    ingredients: [
      '2 cups rice',
      '1/2 cup urad dal',
      '1/4 cup chana dal',
      '4 potatoes, boiled and mashed',
      '2 onions, finely chopped',
      '4 green chilies, chopped',
      '1 tsp mustard seeds',
      '1 tsp cumin seeds',
      'Curry leaves',
      '1 tsp turmeric',
      'Salt to taste',
      'Oil for cooking',
      'Coconut chutney and sambar for serving'
    ],
    instructions: [
      'Soak rice and dals for 6-8 hours, then grind to smooth batter',
      'Ferment batter overnight (12-14 hours)',
      'For filling: Heat oil, add mustard seeds, cumin, and curry leaves',
      'Add onions and green chilies, sauté until golden',
      'Add turmeric, mashed potatoes, and salt. Mix well',
      'Heat griddle, spread thin layer of batter',
      'Cook until golden and crispy',
      'Add potato filling, fold, and serve with chutney and sambar'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=5EZePfQ7JRU',
    nutrition: {
      calories: 380,
      protein: 12,
      carbs: 65,
      fat: 8,
      fiber: 6,
      sugar: 4,
      sodium: 420
    },
    rating: 4.7,
    reviewCount: 892,
    isPublished: true,
    authorId: 'admin',
    views: 3450,
    createdAt: new Date('2024-02-15').toISOString(),
    updatedAt: new Date('2024-02-15').toISOString()
  },
  {
    id: 'in5',
    title: 'Aloo Gobi',
    description: 'Classic North Indian cauliflower and potato curry',
    categoryId: '2',
    difficulty: 'Easy',
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe',
    ingredients: [
      '1 medium cauliflower, cut into florets',
      '3 potatoes, cubed',
      '2 onions, finely chopped',
      '2 tomatoes, chopped',
      '4 garlic cloves, minced',
      '1 inch ginger, grated',
      '2 green chilies, chopped',
      '1 tsp cumin seeds',
      '1 tsp turmeric',
      '1 tsp red chili powder',
      '1 tsp coriander powder',
      '1 tsp garam masala',
      '2 tbsp oil',
      'Fresh cilantro for garnish',
      'Salt to taste'
    ],
    instructions: [
      'Heat oil in a pan, add cumin seeds and let them splutter',
      'Add onions and sauté until golden brown',
      'Add ginger, garlic, and green chilies. Cook for 2 minutes',
      'Add tomatoes and cook until mushy',
      'Add all spices and salt. Cook for 2 minutes',
      'Add potatoes and cauliflower florets',
      'Add 1/2 cup water, cover and cook until vegetables are tender',
      'Garnish with cilantro and serve with roti or rice'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=9vP7QG5t5Ys',
    nutrition: {
      calories: 185,
      protein: 6,
      carbs: 32,
      fat: 6,
      fiber: 7,
      sugar: 8,
      sodium: 380
    },
    rating: 4.5,
    reviewCount: 678,
    isPublished: true,
    authorId: 'admin',
    views: 2340,
    createdAt: new Date('2024-02-15').toISOString(),
    updatedAt: new Date('2024-02-15').toISOString()
  },
  {
    id: 'in6',
    title: 'Palak Paneer',
    description: 'Creamy spinach curry with soft paneer cubes',
    categoryId: '2',
    difficulty: 'Medium',
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b',
    ingredients: [
      '14 oz paneer, cubed',
      '2 bunches spinach (palak), washed',
      '2 onions, roughly chopped',
      '2 tomatoes, chopped',
      '4 garlic cloves',
      '1 inch ginger',
      '2 green chilies',
      '1 tsp cumin seeds',
      '1 tsp turmeric',
      '1 tsp red chili powder',
      '1 tsp coriander powder',
      '1/2 cup cream',
      '2 tbsp oil',
      'Salt to taste'
    ],
    instructions: [
      'Blanch spinach in hot water for 2 minutes, then blend with green chilies to make puree',
      'Blend onions, tomatoes, garlic, and ginger to make paste',
      'Heat oil, add cumin seeds and let them splutter',
      'Add onion-tomato paste and cook until oil separates',
      'Add all spices and salt. Cook for 2 minutes',
      'Add spinach puree and cook for 5 minutes',
      'Add paneer cubes and cream. Simmer for 5 minutes',
      'Serve hot with naan or rice'
    ],
    youtubeUrl: 'https://www.youtube.com/watch?v=QGjT7hL7z8I',
    nutrition: {
      calories: 345,
      protein: 18,
      carbs: 12,
      fat: 26,
      fiber: 4,
      sugar: 5,
      sodium: 520
    },
    rating: 4.6,
    reviewCount: 756,
    isPublished: true,
    authorId: 'admin',
    views: 3120,
    createdAt: new Date('2024-02-15').toISOString(),
    updatedAt: new Date('2024-02-15').toISOString()
  }
];

export const RecipeProvider = ({ children }) => {
  console.log('🔍 RecipeProvider is initializing...');

  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState(initialCategories);
  const [users, setUsers] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('🔍 RecipeProvider useEffect running...');

    const fetchData = async () => {
      try {
        // Fetch recipes from API
        console.log('🔄 Fetching recipes from API...');
        const recipesResponse = await fetch('http://localhost:5000/api/recipes', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (recipesResponse.ok) {
          const recipesData = await recipesResponse.json();
          console.log(`📦 Loaded ${recipesData.length} recipes from API:`, recipesData.map(r => ({ id: r.id, title: r.title, authorId: r.authorId })));
          setRecipes(recipesData);
          console.log('Recipes set to API data');
        } else {
          console.log('📝 API not available, using minimal set');
          setRecipes(minimalRecipes);
          console.log('Recipes set to minimal set');
        }

        // Fetch categories from API
        const categoriesResponse = await fetch('http://localhost:5000/api/categories', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (categoriesResponse.ok) {
          const categoriesData = await categoriesResponse.json();
          setCategories(categoriesData);
        }

        // Fetch users from API
        const usersResponse = await fetch('http://localhost:5000/api/users', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (usersResponse.ok) {
          const usersData = await usersResponse.json();
          setUsers(usersData);
        }

        const storedFavorites = localStorage.getItem('favorites');
        if (storedFavorites) {
          setFavorites(JSON.parse(storedFavorites));
        }

        setLoading(false);
        console.log('✅ RecipeProvider initialized successfully');
      } catch (err) {
        console.error('❌ Error initializing RecipeProvider:', err);
        setError(err.message);
        setRecipes(minimalRecipes);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const addRecipe = async (recipe) => {
    try {
      console.log('Adding recipe:', recipe);
      const response = await fetch('http://localhost:5000/api/recipes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(recipe),
      });

      if (response.ok) {
        const newRecipe = await response.json();
        console.log('Recipe added successfully:', newRecipe);
        setRecipes(prevRecipes => [...prevRecipes, newRecipe]);
        return newRecipe;
      } else {
        throw new Error('Failed to add recipe');
      }
    } catch (err) {
      console.error('Error adding recipe:', err);
      throw err;
    }
  };

  const updateRecipe = async (id, updates) => {
    try {
      const response = await fetch(`http://localhost:5000/api/recipes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        const updatedRecipe = await response.json();
        setRecipes(recipes.map(recipe =>
          recipe.id === id ? updatedRecipe : recipe
        ));
      } else {
        throw new Error('Failed to update recipe');
      }
    } catch (err) {
      console.error('Error updating recipe:', err);
      throw err;
    }
  };

  const deleteRecipe = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/recipes/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setRecipes(recipes.filter(recipe => recipe.id !== id));
        setFavorites(favorites.filter(favId => favId !== id));
      } else {
        throw new Error('Failed to delete recipe');
      }
    } catch (err) {
      console.error('Error deleting recipe:', err);
      throw err;
    }
  };

  const incrementViews = async (id) => {
    try {
      const recipe = recipes.find(r => r.id === id);
      if (recipe) {
        const updatedViews = (recipe.views || 0) + 1;
        await updateRecipe(id, { views: updatedViews });
      }
    } catch (err) {
      console.error('Error incrementing views:', err);
    }
  };

  const updateUser = async (id, updates) => {
    try {
      const response = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        const updatedUser = await response.json();
        setUsers(users.map(user =>
          user.id === id ? updatedUser : user
        ));
      } else {
        throw new Error('Failed to update user');
      }
    } catch (err) {
      console.error('Error updating user:', err);
      throw err;
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setUsers(users.filter(user => user.id !== id));
      } else {
        throw new Error('Failed to delete user');
      }
    } catch (err) {
      console.error('Error deleting user:', err);
      throw err;
    }
  };

  const toggleFavorite = (recipeId) => {
    setFavorites(prev =>
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const getRecipesByCategory = (categoryId) => {
    return recipes.filter(recipe => recipe.categoryId === categoryId);
  };

  const searchRecipes = (query) => {
    const lowerQuery = query.toLowerCase();
    return recipes.filter(recipe =>
      recipe.title.toLowerCase().includes(lowerQuery) ||
      recipe.description.toLowerCase().includes(lowerQuery) ||
      recipe.ingredients.some(ing => ing.toLowerCase().includes(lowerQuery))
    );
  };

  const getUserFavorites = (userId) => {
    if (!userId) return [];
    // For now, favorites are stored globally in localStorage
    // In a real app, you'd store favorites per user
    const favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]');
    return recipes.filter(recipe => favoriteIds.includes(recipe.id));
  };

  const isFavorite = (recipeId) => favorites.includes(recipeId);

  const addToFavorites = (recipeId) => {
    if (!favorites.includes(recipeId)) {
      const newFavorites = [...favorites, recipeId];
      setFavorites(newFavorites);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
    }
  };

  const removeFromFavorites = (recipeId) => {
    const newFavorites = favorites.filter(id => id !== recipeId);
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const value = {
    recipes,
    categories,
    users,
    favorites,
    loading,
    error,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    incrementViews,
    toggleFavorite,
    isFavorite,
    addToFavorites,
    removeFromFavorites,
    getRecipesByCategory,
    searchRecipes,
    getUserFavorites
  };

  if (loading) {
    console.log('⏳ RecipeProvider is loading...');
    return <div style={{ padding: '50px', textAlign: 'center' }}>Loading recipes...</div>;
  }

  if (error) {
    console.error('❌ RecipeProvider error:', error);
    return <div style={{ padding: '50px', textAlign: 'center', color: 'red' }}>Error: {error}</div>;
  }

  console.log('✅ RecipeProvider rendering children');
  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};

export default RecipeProvider;