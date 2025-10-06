import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';

export default function Favorites() {
  const { user } = useAuth();
  const { getUserFavorites } = useRecipes();

  const favoriteRecipes = getUserFavorites(user.id);

  return (
    <div className="favorites-page">
      <div className="page-header">
        <h1>My Favorites</h1>
        <p>Recipes you've saved for later</p>
      </div>

      {favoriteRecipes.length > 0 ? (
        <div className="recipes-grid">
          {favoriteRecipes.map(recipe => (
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
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>You haven't added any favorites yet.</p>
          <Link to="/recipes" className="btn btn-primary">Browse Recipes</Link>
        </div>
      )}
    </div>
  );
}
