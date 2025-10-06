import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';

export default function Recipes() {
  const { recipes, categories } = useRecipes();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  const filteredRecipes = useMemo(() => {
    return recipes
      .filter(r => r.isPublished)
      .filter(recipe => {
        const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = !selectedCategory || recipe.categoryId === selectedCategory;
        const matchesDifficulty = !selectedDifficulty || recipe.difficulty === selectedDifficulty;

        return matchesSearch && matchesCategory && matchesDifficulty;
      });
  }, [recipes, searchQuery, selectedCategory, selectedDifficulty]);

  return (
    <div className="recipes-page">
      <div className="recipes-header">
        <h1>All Recipes</h1>
        <p>Explore our collection of delicious recipes</p>
      </div>

      <div className="recipes-filters">
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="filter-select"
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="filter-select"
        >
          <option value="">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="recipes-grid">
          {filteredRecipes.map(recipe => {
            console.log('Rendering recipe card for:', recipe.id, recipe.title);
            return (
              <Link key={recipe.id} to={`/recipe/${recipe.id}`} className="recipe-card">
                {recipe.imageUrl && (
                  <div className="recipe-image">
                    <img src={recipe.imageUrl} alt={recipe.title} />
                  </div>
                )}
                <div className="recipe-info">
                  <h3>{recipe.title}</h3>
                  <p>{recipe.description}</p>
                  <div className="recipe-meta">
                    <span>{recipe.prepTime + recipe.cookTime} min</span>
                    <span className={`difficulty ${recipe.difficulty}`}>{recipe.difficulty}</span>
                    <span>{recipe.views || 0} views</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <p className="no-results">No recipes found matching your criteria</p>
      )}
    </div>
  );
}
