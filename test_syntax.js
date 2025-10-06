// Test if RecipeContext.jsx has valid syntax
const fs = require('fs');

try {
  const content = fs.readFileSync('./project/src/context/RecipeContext.jsx', 'utf8');
  
  // Check for common syntax issues
  const issues = [];
  
  // Check for incomplete const declarations
  const incompleteConst = content.match(/const\s+\w+\s*$/gm);
  if (incompleteConst) {
    issues.push(`Found incomplete const declarations: ${incompleteConst.length}`);
  }
  
  // Check for unmatched braces
  const openBraces = (content.match(/{/g) || []).length;
  const closeBraces = (content.match(/}/g) || []).length;
  if (openBraces !== closeBraces) {
    issues.push(`Unmatched braces: ${openBraces} open, ${closeBraces} close`);
  }
  
  // Check for unmatched parentheses
  const openParens = (content.match(/\(/g) || []).length;
  const closeParens = (content.match(/\)/g) || []).length;
  if (openParens !== closeParens) {
    issues.push(`Unmatched parentheses: ${openParens} open, ${closeParens} close`);
  }
  
  // Check for unmatched brackets
  const openBrackets = (content.match(/\[/g) || []).length;
  const closeBrackets = (content.match(/\]/g) || []).length;
  if (openBrackets !== closeBrackets) {
    issues.push(`Unmatched brackets: ${openBrackets} open, ${closeBrackets} close`);
  }
  
  console.log('\n=== SYNTAX CHECK RESULTS ===\n');
  
  if (issues.length === 0) {
    console.log('✅ No syntax issues detected!');
    console.log(`   File size: ${content.length} bytes`);
    console.log(`   Lines: ${content.split('\n').length}`);
  } else {
    console.log('⚠️  Potential issues found:');
    issues.forEach(issue => console.log(`   - ${issue}`));
  }
  
  console.log('\n============================\n');
  
} catch (error) {
  console.error('❌ Error reading file:', error.message);
}