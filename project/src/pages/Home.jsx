import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { recipes, categories } = useRecipes();
  const { user } = useAuth();

  const featuredRecipes = recipes.filter(r => r && r.isPublished).slice(0, 6);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Discover & Share Amazing Recipes</h1>
          <p>Join our community of food lovers and explore thousands of delicious recipes</p>
          <div className="hero-buttons">
            <Link to="/recipes" className="btn btn-primary">Browse Recipes</Link>
            {user ? (
              <Link to="/my-recipes" className="btn btn-secondary">Share Your Recipe</Link>
            ) : (
              <Link to="/signup" className="btn btn-secondary">Join Now</Link>
            )}
          </div>
        </div>
      </section>

      <section className="categories-section">
        <h2>Browse by Category</h2>
        <div className="categories-grid">
          {categories.slice(0, 8).map(category => (
            <Link
              key={category.id}
              to={`/recipes?category=${category.id}`}
              className="category-card"
            >
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <h2>Featured Recipes</h2>
        {featuredRecipes.length > 0 ? (
          <div className="recipes-grid">
            {featuredRecipes.map(recipe => (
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
                    <span>{recipe.difficulty}</span>
                    <span>{recipe.views || 0} views</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="no-recipes">No recipes yet. Be the first to share one!</p>
        )}
      </section>
    </div>
  );
}
