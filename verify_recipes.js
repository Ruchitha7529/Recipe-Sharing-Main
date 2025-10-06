// Quick verification script to count recipes by category
const fs = require('fs');

const content = fs.readFileSync('./project/src/context/RecipeContext.jsx', 'utf8');

// Extract all recipe IDs and their categories
const recipePattern = /id: '([^']+)',[\s\S]*?categoryId: '(\d+)'/g;
const recipes = {};
let match;

while ((match = recipePattern.exec(content)) !== null) {
  const [, id, categoryId] = match;
  if (!recipes[categoryId]) {
    recipes[categoryId] = [];
  }
  recipes[categoryId].push(id);
}

const categories = {
  '1': 'Breakfast',
  '2': 'Lunch',
  '3': 'Dinner',
  '4': 'Desserts',
  '5': 'Appetizers',
  '6': 'Beverages',
  '7': 'Salads',
  '8': 'Soups'
};

console.log('\n=== RECIPE VERIFICATION REPORT ===\n');

let totalRecipes = 0;
for (const [categoryId, categoryName] of Object.entries(categories)) {
  const recipeList = recipes[categoryId] || [];
  const count = recipeList.length;
  totalRecipes += count;
  
  console.log(`${categoryName} (Category ${categoryId}): ${count} recipes`);
  if (count > 0) {
    console.log(`  IDs: ${recipeList.join(', ')}`);
  }
  console.log();
}

console.log(`TOTAL RECIPES: ${totalRecipes}`);
console.log('\n=== ID COLLISION CHECK ===\n');

// Check for duplicate IDs
const allIds = Object.values(recipes).flat();
const idCounts = {};
allIds.forEach(id => {
  idCounts[id] = (idCounts[id] || 0) + 1;
});

const duplicates = Object.entries(idCounts).filter(([id, count]) => count > 1);
if (duplicates.length > 0) {
  console.log('⚠️  DUPLICATE IDs FOUND:');
  duplicates.forEach(([id, count]) => {
    console.log(`  - ${id}: appears ${count} times`);
  });
} else {
  console.log('✅ No duplicate IDs found - all recipe IDs are unique!');
}

console.log('\n=================================\n');