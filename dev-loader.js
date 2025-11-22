/**
 * Local Development Loader
 * 
 * This script simplifies the Webflow integration for local development.
 * Instead of embedding multiple scripts, you only need to embed this one.
 * It dynamically injects the Vite client and the main entry point.
 */

(function() {
  const host = 'http://localhost:5173';

  function loadScript(src) {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = src;
    document.head.appendChild(script);
  }

  console.log('Connecting to local Vite server...');
  loadScript(`${host}/@vite/client`);
  loadScript(`${host}/src/main.js`);
})();
