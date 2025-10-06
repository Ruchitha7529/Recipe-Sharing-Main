import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';
import RecipeForm from '../components/RecipeForm';

export default function MyRecipes() {
  const { user } = useAuth();
  const { recipes, deleteRecipe } = useRecipes();
  const [showForm, setShowForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);

  const myRecipes = recipes.filter(r => r.authorId === user.id);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      deleteRecipe(id);
    }
  };

  const handleEdit = (recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingRecipe(null);
  };

  return (
    <div className="my-recipes-page">
      <div className="page-header">
        <h1>My Recipes</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          Create New Recipe
        </button>
      </div>

      {showForm && (
        <RecipeForm
          recipe={editingRecipe}
          onClose={handleFormClose}
        />
      )}

      {myRecipes.length > 0 ? (
        <div className="recipes-grid">
          {myRecipes.map(recipe => (
            <div key={recipe.id} className="recipe-card">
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
                <div className="recipe-actions">
                  <Link to={`/recipe/${recipe.id}`} className="btn btn-small">View</Link>
                  <button onClick={() => handleEdit(recipe)} className="btn btn-small btn-secondary">Edit</button>
                  <button onClick={() => handleDelete(recipe.id)} className="btn btn-small btn-danger">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>You haven't created any recipes yet.</p>
          <button onClick={() => setShowForm(true)} className="btn btn-primary">
            Create Your First Recipe
          </button>
        </div>
      )}
    </div>
  );
}
