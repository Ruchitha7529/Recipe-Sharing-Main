import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';

export default function RecipeDetail() {
  const { id } = useParams();
  console.log('RecipeDetail component rendered with id:', id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { recipes, incrementViews, isFavorite, addToFavorites, removeFromFavorites, categories, loading } = useRecipes();
  const [recipe, setRecipe] = useState(null);
  const [recipeNotFound, setRecipeNotFound] = useState(false);

  useEffect(() => {
    console.log('RecipeDetail useEffect:', { id, loading, recipesCount: recipes.length, recipeIds: recipes.map(r => r.id) });
    if (!loading && recipes.length > 0) {
      const foundRecipe = recipes.find(r => r.id === id);
      console.log('Found recipe:', foundRecipe);
      if (foundRecipe) {
        setRecipe(foundRecipe);
        setRecipeNotFound(false);
        incrementViews(id);
      } else {
        setRecipeNotFound(true);
      }
    }
  }, [id, recipes, loading]);

  if (loading) {
    return <div className="loading">Loading recipe...</div>;
  }

  if (recipeNotFound) {
    return (
      <div className="recipe-not-found">
        <h1>Recipe Not Found</h1>
        <p>The recipe you're looking for doesn't exist or may have been removed.</p>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Back to Home
        </button>
      </div>
    );
  }

  if (!recipe) {
    return <div className="loading">Recipe not found</div>;
  }

  const category = categories.find(c => c.id === recipe.categoryId);
  const isUserFavorite = user ? isFavorite(user.id, recipe.id) : false;

  const handleFavoriteToggle = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (isUserFavorite) {
      removeFromFavorites(user.id, recipe.id);
    } else {
      addToFavorites(user.id, recipe.id);
    }
  };

  return (
    <div className="recipe-detail">
      <div className="recipe-detail-header">
        {recipe.imageUrl && (
          <div className="recipe-detail-image">
            <img src={recipe.imageUrl} alt={recipe.title} />
          </div>
        )}

        <div className="recipe-detail-info">
          <h1>{recipe.title}</h1>
          <p className="recipe-description">{recipe.description}</p>

          <div className="recipe-stats">
            <div className="stat">
              <span className="stat-label">Prep Time</span>
              <span className="stat-value">{recipe.prepTime} min</span>
            </div>
            <div className="stat">
              <span className="stat-label">Cook Time</span>
              <span className="stat-value">{recipe.cookTime} min</span>
            </div>
            <div className="stat">
              <span className="stat-label">Servings</span>
              <span className="stat-value">{recipe.servings}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Difficulty</span>
              <span className={`stat-value difficulty ${recipe.difficulty}`}>{recipe.difficulty}</span>
            </div>
            {recipe.rating && (
              <div className="stat">
                <span className="stat-label">Rating</span>
                <span className="stat-value">⭐ {recipe.rating}/5 ({recipe.reviewCount || 0} reviews)</span>
              </div>
            )}
          </div>

          <div className="recipe-actions">
            <button onClick={handleFavoriteToggle} className="btn btn-secondary">
              {isUserFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
            <div className="share-buttons">
              <button
                onClick={() => {
                  const subject = `Check out this recipe: ${recipe.title}`;
                  const body = `I found this amazing recipe on our recipe app!\n\n${recipe.title}\n${recipe.description}\n\nView full recipe: ${window.location.href}`;
                  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                }}
                className="btn btn-share btn-email"
                title="Share via Email"
              >
                📧 Email
              </button>
              <button
                onClick={() => {
                  const text = `Check out this recipe: ${recipe.title}\n\n${recipe.description}\n\nView full recipe: ${window.location.href}`;
                  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="btn btn-share btn-whatsapp"
                title="Share via WhatsApp"
              >
                📱 WhatsApp
              </button>
            </div>
            {category && (
              <Link to={`/recipes?category=${category.id}`} className="category-badge">
                {category.name}
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="recipe-content">
        {recipe.youtubeUrl && (
          <section className="youtube-section">
            <h2>Video Tutorial</h2>
            <div className="video-container">
              <iframe
                width="100%"
                height="400"
                src={recipe.youtubeUrl.replace('watch?v=', 'embed/')}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </section>
        )}

        {recipe.nutrition && (
          <section className="nutrition-section">
            <h2>Nutrition Information (per serving)</h2>
            <div className="nutrition-grid">
              <div className="nutrition-item">
                <span className="nutrition-label">Calories</span>
                <span className="nutrition-value">{recipe.nutrition.calories}</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Protein</span>
                <span className="nutrition-value">{recipe.nutrition.protein}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Carbs</span>
                <span className="nutrition-value">{recipe.nutrition.carbs}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Fat</span>
                <span className="nutrition-value">{recipe.nutrition.fat}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Fiber</span>
                <span className="nutrition-value">{recipe.nutrition.fiber}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Sugar</span>
                <span className="nutrition-value">{recipe.nutrition.sugar}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Sodium</span>
                <span className="nutrition-value">{recipe.nutrition.sodium}mg</span>
              </div>
            </div>
          </section>
        )}

        <section className="ingredients-section">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.ingredients && recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section className="instructions-section">
          <h2>Instructions</h2>
          <ol className="instructions-list">
            {recipe.instructions && recipe.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
