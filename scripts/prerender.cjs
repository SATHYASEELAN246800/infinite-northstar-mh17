const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const React = require('react');
const { renderToString } = require('react-dom/server');

async function prerender() {
  console.log('1. Building client assets with Vite...');
  execSync('npx vite build', { stdio: 'inherit' });

  console.log('2. Building SSR bundle with Vite...');
  execSync('npx vite build --ssr src/App.tsx --outDir dist-ssr', { stdio: 'inherit' });

  console.log('3. Pre-rendering App component to static HTML...');
  const ssrPath = path.resolve(__dirname, '../dist-ssr/App.js');
  const { App } = require(ssrPath);
  const appHtml = renderToString(React.createElement(App));
  console.log(`Pre-rendered HTML generated (${appHtml.length.toLocaleString()} bytes).`);

  console.log('4. Injecting pre-rendered HTML into dist/index.html...');
  const distIndexPath = path.resolve(__dirname, '../dist/index.html');
  let html = fs.readFileSync(distIndexPath, 'utf8');

  // Replace <div id="root"></div> with the full pre-rendered HTML
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not find <div id="root"></div> in dist/index.html');
  }

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  fs.writeFileSync(distIndexPath, html, 'utf8');
  console.log('Successfully injected static DOM into dist/index.html!');

  console.log('5. Creating dist/200.html SPA routing fallback...');
  fs.writeFileSync(path.resolve(__dirname, '../dist/200.html'), html, 'utf8');

  console.log('6. Ensuring dist/CNAME is configured...');
  fs.writeFileSync(path.resolve(__dirname, '../dist/CNAME'), 'infinite-northstar-mh17.surge.sh', 'utf8');

  console.log('7. Cleaning up dist-ssr temporary build...');
  fs.rmSync(path.resolve(__dirname, '../dist-ssr'), { recursive: true, force: true });

  console.log('Pre-rendering pipeline complete! Ready for production deployment.');
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
