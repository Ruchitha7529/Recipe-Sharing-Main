// Quick check to see if RecipeContext can be parsed
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'project', 'src', 'context', 'RecipeContext.jsx');
const content = fs.readFileSync(filePath, 'utf8');

console.log('File size:', content.length, 'characters');
console.log('File lines:', content.split('\n').length);

// Check for common issues
const issues = [];

// Check for incomplete lines
if (content.includes('if (storedFavorite') && !content.includes('if (storedFavorites)')) {
  issues.push('❌ Found incomplete "storedFavorite" (missing "s")');
}

// Check for proper exports
if (!content.includes('export default RecipeProvider')) {
  issues.push('❌ Missing default export');
}

if (!content.includes('export const RecipeProvider')) {
  issues.push('❌ Missing RecipeProvider export');
}

// Check for proper closing
const openBraces = (content.match(/{/g) || []).length;
const closeBraces = (content.match(/}/g) || []).length;
console.log('Open braces:', openBraces);
console.log('Close braces:', closeBraces);

if (openBraces !== closeBraces) {
  issues.push(`❌ Brace mismatch: ${openBraces} open, ${closeBraces} close`);
}

// Count recipes
const recipeMatches = content.match(/id: '[a-z0-9]+',\s*title:/g);
console.log('Total recipes found:', recipeMatches ? recipeMatches.length : 0);

if (issues.length > 0) {
  console.log('\n⚠️  ISSUES FOUND:');
  issues.forEach(issue => console.log(issue));
} else {
  console.log('\n✅ No obvious syntax issues found');
}

// Check for the specific line that was cut off
const lines = content.split('\n');
const line4607 = lines[4606]; // 0-indexed
console.log('\nLine 4607:', line4607 ? `"${line4607}"` : 'DOES NOT EXIST');

// Find lines with "storedFavorite"
lines.forEach((line, idx) => {
  if (line.includes('storedFavorite') && !line.includes('storedFavorites')) {
    console.log(`⚠️  Line ${idx + 1}: ${line.trim()}`);
  }
});