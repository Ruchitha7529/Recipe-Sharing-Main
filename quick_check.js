// Quick check to display recipe counts by category
const fs = require('fs');

const content = fs.readFileSync('./project/src/context/RecipeContext.jsx', 'utf8');

// Count recipes by category
const categories = {
  '1': { name: 'Breakfast', count: 0 },
  '2': { name: 'Lunch', count: 0 },
  '3': { name: 'Dinner', count: 0 },
  '4': { name: 'Desserts', count: 0 },
  '5': { name: 'Appetizers', count: 0 },
  '6': { name: 'Beverages', count: 0 },
  '7': { name: 'Salads', count: 0 },
  '8': { name: 'Soups', count: 0 }
};

// Count occurrences of categoryId
for (let i = 1; i <= 8; i++) {
  const regex = new RegExp(`categoryId: '${i}'`, 'g');
  const matches = content.match(regex);
  categories[i].count = matches ? matches.length : 0;
}

console.log('\n╔════════════════════════════════════════════╗');
console.log('║   RECIPE APPLICATION - STATUS REPORT      ║');
console.log('╚════════════════════════════════════════════╝\n');

let total = 0;
Object.entries(categories).forEach(([id, data]) => {
  const status = data.count === 12 ? '✅' : '⚠️';
  const padding = ' '.repeat(15 - data.name.length);
  console.log(`${status} ${data.name}:${padding}${data.count} recipes`);
  total += data.count;
});

console.log('\n' + '─'.repeat(46));
console.log(`   TOTAL RECIPES:              ${total} recipes`);
console.log('─'.repeat(46) + '\n');

if (total === 96) {
  console.log('🎉 SUCCESS! All categories are fully populated!\n');
} else {
  console.log(`⚠️  Expected 96 recipes, found ${total}\n`);
}