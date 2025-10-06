const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/recipeapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected for seeding'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Recipe Schema (same as in server.js)
const recipeSchema = new mongoose.Schema({
  id: String,
  title: String,
  description: String,
  categoryId: String,
  difficulty: String,
  prepTime: Number,
  cookTime: Number,
  servings: Number,
  imageUrl: String,
  ingredients: [String],
  instructions: [String],
  youtubeUrl: String,
  nutrition: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number,
    sugar: Number,
    sodium: Number
  },
  rating: Number,
  reviewCount: Number,
  isPublished: Boolean,
  authorId: String,
  views: Number,
  createdAt: Date,
  updatedAt: Date
});

const Recipe = mongoose.model('Recipe', recipeSchema);

// Indian recipes to add
const indianRecipes = [
  {
    id: 'in1',
    title: 'Butter Chicken',
    description: 'Rich and creamy Indian butter chicken with tender chicken pieces',
    categoryId: '3', // Dinner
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
    categoryId: '1', // Breakfast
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
    categoryId: '2', // Lunch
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

async function seedDatabase() {
  try {
    // Clear existing recipes
    await Recipe.deleteMany({});
    console.log('🧹 Cleared existing recipes from database');

    // Read recipes directly from RecipeContext.jsx
    const contextPath = path.join(__dirname, '..', 'project', 'src', 'context', 'RecipeContext.jsx');
    console.log(`📖 Reading recipes from RecipeContext.jsx`);

    let contextContent = fs.readFileSync(contextPath, 'utf8');

    // Extract recipes array - look for the pattern after minimalRecipes
    const recipesStartPattern = /minimalRecipes = \[[\s\S]*?\];/;
    const recipesMatch = contextContent.match(recipesStartPattern);

    let allRecipes = [];

    if (recipesMatch) {
      try {
        // Extract just the array content
        const recipesString = recipesMatch[0].replace('minimalRecipes = ', '');
        const recipes = eval(recipesString);
        allRecipes = recipes;
        console.log(`✅ Extracted ${recipes.length} recipes from RecipeContext.jsx`);
      } catch (error) {
        console.log('❌ Error parsing recipes from RecipeContext.jsx:', error.message);
        // Fallback: use Indian recipes only
        allRecipes = indianRecipes;
      }
    } else {
      console.log('❌ Could not find recipes array in RecipeContext.jsx');
      // Fallback: use Indian recipes only
      allRecipes = indianRecipes;
    }

    // Add Indian recipes (they might already be included, but ensure they're there)
    const existingIds = allRecipes.map(r => r.id);
    const newIndianRecipes = indianRecipes.filter(r => !existingIds.includes(r.id));
    allRecipes = allRecipes.concat(newIndianRecipes);

    if (newIndianRecipes.length > 0) {
      console.log(`🍛 Added ${newIndianRecipes.length} additional Indian recipes`);
    }

    // Remove duplicates based on ID
    const uniqueRecipes = allRecipes.filter((recipe, index, self) =>
      index === self.findIndex(r => r.id === recipe.id)
    );

    console.log(`🔄 Removed duplicates. Total unique recipes: ${uniqueRecipes.length}`);

    // Insert all recipes into database
    const insertedRecipes = await Recipe.insertMany(uniqueRecipes);
    console.log(`✅ Successfully inserted ${insertedRecipes.length} recipes into database`);

    // Verify the insertion
    const count = await Recipe.countDocuments();
    console.log(`📊 Total recipes in database: ${count}`);

    // Show category breakdown
    const categories = await Recipe.aggregate([
      { $group: { _id: '$categoryId', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    console.log('\n📂 Recipes by category:');
    categories.forEach(cat => {
      console.log(`Category ${cat._id}: ${cat.count} recipes`);
    });

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('🍽️  Your recipe app now has all recipes including Indian cuisine!');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the seeding function
seedDatabase();