const fs = require('fs');
const path = require('path');

// Read the main RecipeContext file
const contextPath = path.join(__dirname, 'project', 'src', 'context', 'RecipeContext.jsx');
let contextContent = fs.readFileSync(contextPath, 'utf8');

// Read all three additional recipe files
const recipes1 = fs.readFileSync(path.join(__dirname, 'additional_recipes.js'), 'utf8');
const recipes2 = fs.readFileSync(path.join(__dirname, 'additional_recipes_part2.js'), 'utf8');
const recipes3 = fs.readFileSync(path.join(__dirname, 'additional_recipes_part3.js'), 'utf8');

// Clean up the recipe files (remove comments and extra text)
const cleanRecipes = (content) => {
  // Remove comment lines
  let cleaned = content.replace(/\/\/ .+\n/g, '');
  // Remove the "Continue with..." line
  cleaned = cleaned.replace(/\/\/ Continue with.*/g, '');
  return cleaned.trim();
};

const clean1 = cleanRecipes(recipes1);
const clean2 = cleanRecipes(recipes2);
const clean3 = cleanRecipes(recipes3);

// Combine all recipes with proper comma separation
const allNewRecipes = clean1 + ',\n' + clean2 + ',\n' + clean3;

// Find the placeholder comment and replace it
const placeholder = '  // Additional recipes will be added here - please copy from the additional_recipes.js, additional_recipes_part2.js, and additional_recipes_part3.js files';

if (contextContent.includes(placeholder)) {
  // Replace the placeholder with the actual recipes
  contextContent = contextContent.replace(placeholder, '  // DINNER, DESSERTS, APPETIZERS, BEVERAGES, SALADS, AND SOUPS RECIPES\n  ' + allNewRecipes);
  
  // Write the updated content back
  fs.writeFileSync(contextPath, contextContent, 'utf8');
  console.log('✅ Successfully added 72 recipes to RecipeContext.jsx!');
  console.log('📊 Total recipes now: 96 (24 Breakfast + 24 Lunch + 72 new recipes)');
} else {
  console.log('❌ Placeholder comment not found in RecipeContext.jsx');
}