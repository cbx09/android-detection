const fs = require('fs');
const babel = require('@babel/core');
try {
  const code = fs.readFileSync('src/pages/HomePage.tsx', 'utf-8');
  babel.transformSync(code, {
    presets: ['@babel/preset-typescript', '@babel/preset-react']
  });
  console.log("Parse Success!");
} catch (e) {
  console.error("Parse Error:", e.message);
}
