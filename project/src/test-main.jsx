import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

console.log('🔍 Test main.jsx is loading...');

const TestApp = () => {
  console.log('✅ TestApp component is rendering');
  return (
    <div style={{ padding: '50px', fontFamily: 'Arial' }}>
      <h1>✅ React is Working!</h1>
      <p>If you see this, React is loading correctly.</p>
      <p>The issue is likely in one of the Context providers.</p>
    </div>
  );
};

const root = document.getElementById('root');
console.log('Root element:', root);

if (root) {
  createRoot(root).render(
    <StrictMode>
      <TestApp />
    </StrictMode>
  );
  console.log('✅ App rendered successfully');
} else {
  console.error('❌ Root element not found!');
}