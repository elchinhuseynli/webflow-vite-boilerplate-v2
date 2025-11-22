import './styles/global.css';
import './global.js';

/**
 * Inject CSS
 * Automatically loads the main.css file relative to this script.
 */
(function() {
  // Only run in production (when not using Vite dev server)
  if (!import.meta.env.DEV) {
    const script = document.currentScript;
    if (script) {
      const url = script.src.replace(/\.js$/, '.css');
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      document.head.appendChild(link);
      console.log('Injected CSS:', url);
    }
  }
})();

/**
 * Webflow Vite Router
 * 
 * This script reads the 'data-route' attribute from the body tag
 * and dynamically imports the corresponding module from src/pages or src/collections.
 */

const route = document.body.getAttribute('data-route');

// Map of all available page modules (recursive)
const pages = import.meta.glob('./pages/**/*.js');
const collections = import.meta.glob('./collections/**/*.js');

async function loadRoute() {
  if (!route) {
    console.log('No data-route attribute found on body.');
    return;
  }

  console.log(`Loading route: ${route}`);

  // Helper to find a module that ends with the specific filename
  const findModule = (modules, filename) => {
    // We look for a key that ends with /filename.js
    // This handles both ./pages/filename.js and ./pages/subfolder/filename.js
    const key = Object.keys(modules).find(k => k.endsWith(`/${filename}.js`));
    return key ? modules[key] : null;
  };

  // Check if it's a page
  const pageLoader = findModule(pages, route);
  if (pageLoader) {
    try {
      await pageLoader();
      console.log(`Successfully loaded page: ${route}`);
      return;
    } catch (error) {
      console.error(`Error loading page ${route}:`, error);
    }
  }

  // Check if it's a collection (e.g. collection-event -> event.js)
  if (route.startsWith('collection-')) {
    const collectionName = route.replace('collection-', '');
    const collectionLoader = findModule(collections, collectionName);
    
    if (collectionLoader) {
      try {
        await collectionLoader();
        console.log(`Successfully loaded collection: ${collectionName}`);
        return;
      } catch (error) {
        console.error(`Error loading collection ${collectionName}:`, error);
      }
    }
  }

  console.warn(`Route not found: ${route}`);
}

// Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadRoute);
} else {
  loadRoute();
}
