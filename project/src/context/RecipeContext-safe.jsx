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
  }
];

export const RecipeProvider = ({ children }) => {
  console.log('🔍 RecipeProvider is initializing...');
  
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState(initialCategories);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('🔍 RecipeProvider useEffect running...');
    
    try {
      // Try to load from localStorage
      const storedRecipes = localStorage.getItem('recipes');
      if (storedRecipes) {
        console.log('📦 Loading recipes from localStorage...');
        const parsed = JSON.parse(storedRecipes);
        console.log(`✅ Loaded ${parsed.length} recipes`);
        setRecipes(parsed);
      } else {
        console.log('📝 No stored recipes, using minimal set');
        setRecipes(minimalRecipes);
      }

      const storedCategories = localStorage.getItem('categories');
      if (storedCategories) {
        setCategories(JSON.parse(storedCategories));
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
  }, []);

  const addRecipe = (recipe) => {
    const newRecipe = {
      ...recipe,
      id: `custom-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
      rating: 0,
      reviewCount: 0
    };
    setRecipes([...recipes, newRecipe]);
    return newRecipe;
  };

  const updateRecipe = (id, updates) => {
    setRecipes(recipes.map(recipe =>
      recipe.id === id
        ? { ...recipe, ...updates, updatedAt: new Date().toISOString() }
        : recipe
    ));
  };

  const deleteRecipe = (id) => {
    setRecipes(recipes.filter(recipe => recipe.id !== id));
    setFavorites(favorites.filter(favId => favId !== id));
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

  const value = {
    recipes,
    categories,
    favorites,
    loading,
    error,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    toggleFavorite,
    getRecipesByCategory,
    searchRecipes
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