import { useState, useEffect } from 'react';
import { useRecipes } from '../context/RecipeContext';
import RecipeForm from '../components/RecipeForm';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('recipes');

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <p>Manage recipes, categories, and users</p>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === 'recipes' ? 'active' : ''}`}
          onClick={() => setActiveTab('recipes')}
        >
          Recipes
        </button>
        <button
          className={`tab-button ${activeTab === 'categories' ? 'active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          Categories
        </button>
        <button
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button
          className={`tab-button ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'recipes' && <RecipesManager />}
        {activeTab === 'categories' && <CategoriesManager />}
        {activeTab === 'users' && <UsersManager />}
        {activeTab === 'stats' && <Statistics />}
      </div>
    </div>
  );
}

function RecipesManager() {
  const { recipes, deleteRecipe, updateRecipe } = useRecipes();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      deleteRecipe(id);
    }
  };

  const togglePublish = (recipe) => {
    updateRecipe(recipe.id, { isPublished: !recipe.isPublished });
  };

  return (
    <div className="admin-section">
      <div className="section-header">
        <h2>All Recipes ({recipes.length})</h2>
        <button onClick={() => setShowCreateForm(true)} className="btn btn-primary">
          Create Recipe
        </button>
      </div>

      {(showCreateForm || editingRecipe) && (
        <RecipeForm
          recipe={editingRecipe}
          onClose={() => {
            setShowCreateForm(false);
            setEditingRecipe(null);
          }}
        />
      )}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Difficulty</th>
              <th>Views</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recipes.map(recipe => (
              <tr key={recipe.id}>
                <td>{recipe.title}</td>
                <td>{recipe.authorId}</td>
                <td>{recipe.categoryId}</td>
                <td>
                  <span className={`badge ${recipe.difficulty}`}>{recipe.difficulty}</span>
                </td>
                <td>{recipe.views || 0}</td>
                <td>
                  <span className={`badge ${recipe.isPublished ? 'published' : 'draft'}`}>
                    {recipe.isPublished ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="actions">
                  <button
                    onClick={() => setEditingRecipe(recipe)}
                    className="btn btn-small btn-primary"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => togglePublish(recipe)}
                    className="btn btn-small btn-secondary"
                  >
                    {recipe.isPublished ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    onClick={() => handleDelete(recipe.id)}
                    className="btn btn-small btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CategoriesManager() {
  const { categories, addCategory, updateCategory, deleteCategory } = useRecipes();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateCategory(editingId, formData);
      setEditingId(null);
    } else {
      addCategory(formData);
      setIsAdding(false);
    }
    setFormData({ name: '', description: '' });
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setFormData({ name: category.name, description: category.description });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      deleteCategory(id);
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', description: '' });
  };

  return (
    <div className="admin-section">
      <div className="section-header">
        <h2>Categories ({categories.length})</h2>
        {!isAdding && !editingId && (
          <button onClick={() => setIsAdding(true)} className="btn btn-primary">
            Add Category
          </button>
        )}
      </div>

      {(isAdding || editingId) && (
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <label htmlFor="name">Category Name</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="2"
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update' : 'Add'} Category
            </button>
            <button type="button" onClick={handleCancel} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(category => (
              <tr key={category.id}>
                <td><strong>{category.name}</strong></td>
                <td>{category.description}</td>
                <td className="actions">
                  <button
                    onClick={() => handleEdit(category)}
                    className="btn btn-small btn-secondary"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="btn btn-small btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function UsersManager() {
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem('users') || '[]');
  });

  const updateUserRole = (userId, newRole) => {
    const updatedUsers = users.map(u =>
      u.id === userId ? { ...u, role: newRole } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const deleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updatedUsers = users.filter(u => u.id !== userId);
      setUsers(updatedUsers);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
    }
  };

  return (
    <div className="admin-section">
      <h2>Users ({users.length})</h2>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>
                  <select
                    value={user.role}
                    onChange={(e) => updateUserRole(user.id, e.target.value)}
                    className="role-select"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td className="actions">
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="btn btn-small btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Statistics() {
  const { recipes, categories, users } = useRecipes();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshTrigger(prev => prev + 1);
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

  const stats = {
    totalRecipes: recipes.length,
    publishedRecipes: recipes.filter(r => r.isPublished).length,
    totalUsers: users.length,
    totalCategories: categories.length,
    totalViews: recipes.reduce((sum, r) => sum + (r.views || 0), 0),
    totalFavorites: favorites.length
  };

  const difficultyStats = {
    easy: recipes.filter(r => r.difficulty === 'easy').length,
    medium: recipes.filter(r => r.difficulty === 'medium').length,
    hard: recipes.filter(r => r.difficulty === 'hard').length
  };

  const topRecipes = recipes
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  return (
    <div className="admin-section">
      <h2>Platform Statistics</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Recipes</h3>
          <p className="stat-number">{stats.totalRecipes}</p>
        </div>
        <div className="stat-card">
          <h3>Published Recipes</h3>
          <p className="stat-number">{stats.publishedRecipes}</p>
        </div>
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <h3>Total Views</h3>
          <p className="stat-number">{stats.totalViews}</p>
        </div>
        <div className="stat-card">
          <h3>Total Favorites</h3>
          <p className="stat-number">{stats.totalFavorites}</p>
        </div>
        <div className="stat-card">
          <h3>Categories</h3>
          <p className="stat-number">{stats.totalCategories}</p>
        </div>
      </div>

      <div className="stats-section">
        <h3>Recipes by Difficulty</h3>
        <div className="difficulty-stats">
          <div className="difficulty-stat">
            <span className="badge easy">Easy</span>
            <span>{difficultyStats.easy}</span>
          </div>
          <div className="difficulty-stat">
            <span className="badge medium">Medium</span>
            <span>{difficultyStats.medium}</span>
          </div>
          <div className="difficulty-stat">
            <span className="badge hard">Hard</span>
            <span>{difficultyStats.hard}</span>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <h3>Top Recipes by Views</h3>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Recipe</th>
                <th>Views</th>
                <th>Difficulty</th>
              </tr>
            </thead>
            <tbody>
              {topRecipes.map(recipe => (
                <tr key={recipe.id}>
                  <td>{recipe.title}</td>
                  <td>{recipe.views || 0}</td>
                  <td>
                    <span className={`badge ${recipe.difficulty}`}>{recipe.difficulty}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
