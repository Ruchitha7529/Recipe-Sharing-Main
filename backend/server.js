const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/recipeapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Recipe Schema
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

// Category Schema
const categorySchema = new mongoose.Schema({
  id: String,
  name: String,
  description: String
});

const Category = mongoose.model('Category', categorySchema);

// User Schema
const userSchema = new mongoose.Schema({
  id: String,
  fullName: String,
  email: String,
  password: String,
  role: { type: String, default: 'user' },
  avatarUrl: String,
  bio: String,
  createdAt: Date
});

const User = mongoose.model('User', userSchema);

// Routes
app.get('/api/recipes', async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/recipes/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findOne({ id: req.params.id });
    if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/recipes', async (req, res) => {
  try {
    const recipe = new Recipe(req.body);
    await recipe.save();
    res.status(201).json(recipe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/recipes/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    );
    if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/recipes/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findOneAndDelete({ id: req.params.id });
    if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
    res.json({ message: 'Recipe deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/categories', async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findOneAndDelete({ id: req.params.id });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isValidPassword = await require('bcryptjs').compare(password, user.password);
    if (!isValidPassword) return res.status(401).json({ error: 'Invalid credentials' });

    const token = require('jsonwebtoken').sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    const { password: _, ...userWithoutPassword } = user.toObject();
    res.json({ user: userWithoutPassword, token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email already exists' });

    const hashedPassword = await require('bcryptjs').hash(password, 10);
    const user = new User({
      id: Date.now().toString(),
      fullName,
      email,
      password: hashedPassword,
      role: email === 'admin@recipe.com' ? 'admin' : 'user',
      createdAt: new Date()
    });

    await user.save();
    const { password: _, ...userWithoutPassword } = user.toObject();
    res.status(201).json({ user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Initialize with some data
const initializeData = async () => {
  try {
    // Initialize users first
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const bcrypt = require('bcryptjs');
      const initialUsers = [
        {
          id: 'admin',
          fullName: 'Admin User',
          email: 'admin@recipe.com',
          password: await bcrypt.hash('password', 10),
          role: 'admin',
          avatarUrl: '',
          bio: 'Recipe app administrator',
          createdAt: new Date()
        },
        {
          id: 'user1',
          fullName: 'Demo User',
          email: 'demo@example.com',
          password: await bcrypt.hash('password', 10),
          role: 'user',
          avatarUrl: '',
          bio: 'Demo user account',
          createdAt: new Date()
        }
      ];

      await User.insertMany(initialUsers);
      console.log('Initial users added');
    }

    const recipeCount = await Recipe.countDocuments();
    if (recipeCount === 0) {
      // Add initial recipes (including the Indian ones)
      const initialRecipes = [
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
          createdAt: new Date('2024-01-22'),
          updatedAt: new Date('2024-01-22')
        },
        {
          id: 'r1',
          title: 'Chicken Biryani',
          description: 'Aromatic and flavorful Indian rice dish with tender chicken',
          categoryId: '3',
          difficulty: 'medium',
          prepTime: 45,
          cookTime: 60,
          servings: 6,
          imageUrl: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800',
          ingredients: [
            '2 cups basmati rice',
            '500g chicken pieces',
            '2 onions, sliced',
            '2 tomatoes, chopped',
            '2 tbsp ginger-garlic paste',
            '1 cup yogurt',
            '2 tsp biryani masala',
            '1 tsp turmeric',
            '2 tsp red chili powder',
            'Saffron strands',
            'Fresh cilantro and mint',
            'Oil and ghee'
          ],
          instructions: [
            'Marinate chicken with yogurt, spices, and ginger-garlic paste for 2 hours',
            'Cook basmati rice with whole spices until 70% done',
            'Fry onions until golden brown',
            'Layer rice, marinated chicken, fried onions, and herbs in a pot',
            'Add saffron milk and ghee',
            'Cook on low heat for 30-40 minutes until chicken is tender'
          ],
          youtubeUrl: 'https://www.youtube.com/watch?v=example',
          nutrition: { calories: 450, protein: 25, carbs: 60, fat: 15, fiber: 3, sugar: 5, sodium: 380 },
          rating: 4.8,
          reviewCount: 892,
          isPublished: true,
          authorId: 'admin',
          views: 1200,
          createdAt: new Date('2024-01-20'),
          updatedAt: new Date('2024-01-20')
        },
        {
          id: 'r2',
          title: 'Paneer Butter Masala',
          description: 'Creamy and rich Indian curry with paneer cubes',
          categoryId: '3',
          difficulty: 'easy',
          prepTime: 15,
          cookTime: 25,
          servings: 4,
          imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014feea6625?w=800',
          ingredients: [
            '250g paneer, cubed',
            '2 onions, pureed',
            '2 tomatoes, pureed',
            '1/2 cup cream',
            '2 tbsp butter',
            '1 tbsp ginger-garlic paste',
            '1 tsp garam masala',
            '1 tsp red chili powder',
            '1/2 tsp turmeric',
            'Kasuri methi (dried fenugreek)',
            'Salt to taste'
          ],
          instructions: [
            'Heat butter in a pan, add onion puree and cook until golden',
            'Add ginger-garlic paste and cook for 2 minutes',
            'Add tomato puree and spices, cook until oil separates',
            'Add paneer cubes and simmer for 5 minutes',
            'Add cream and kasuri methi',
            'Serve hot with naan or rice'
          ],
          youtubeUrl: 'https://www.youtube.com/watch?v=example',
          nutrition: { calories: 380, protein: 15, carbs: 12, fat: 28, fiber: 2, sugar: 8, sodium: 420 },
          rating: 4.6,
          reviewCount: 567,
          isPublished: true,
          authorId: 'admin',
          views: 950,
          createdAt: new Date('2024-01-21'),
          updatedAt: new Date('2024-01-21')
        },
        {
          id: 'r3',
          title: 'Chocolate Chip Cookies',
          description: 'Classic homemade cookies with gooey chocolate chips',
          categoryId: '4',
          difficulty: 'easy',
          prepTime: 15,
          cookTime: 12,
          servings: 24,
          imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800',
          ingredients: [
            '2 1/4 cups all-purpose flour',
            '1 tsp baking soda',
            '1 tsp salt',
            '1 cup butter, softened',
            '3/4 cup granulated sugar',
            '3/4 cup brown sugar',
            '2 large eggs',
            '2 tsp vanilla extract',
            '2 cups chocolate chips'
          ],
          instructions: [
            'Preheat oven to 375°F (190°C)',
            'Mix flour, baking soda, and salt in a bowl',
            'Cream butter and sugars until fluffy',
            'Beat in eggs and vanilla',
            'Gradually add flour mixture',
            'Stir in chocolate chips',
            'Drop rounded tablespoons onto ungreased baking sheets',
            'Bake 9-11 minutes until golden brown'
          ],
          youtubeUrl: 'https://www.youtube.com/watch?v=example',
          nutrition: { calories: 180, protein: 2, carbs: 25, fat: 9, fiber: 1, sugar: 18, sodium: 120 },
          rating: 4.9,
          reviewCount: 1200,
          isPublished: true,
          authorId: 'admin',
          views: 2100,
          createdAt: new Date('2024-01-18'),
          updatedAt: new Date('2024-01-18')
        }
      ];

      await Recipe.insertMany(initialRecipes);
      console.log('Initial recipes added');
    }

    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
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

      await Category.insertMany(initialCategories);
      console.log('Initial categories added');
    }
  } catch (error) {
    console.error('Error initializing data:', error);
  }
};

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  initializeData();
});