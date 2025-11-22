# Vite Webflow Boilerplate

A professional Vite boilerplate designed for seamless integration with Webflow. It allows you to write modern JavaScript and CSS in a modular way while Webflow handles the visual design.

## Features

- **Dynamic Routing**: Automatically loads the correct JavaScript file based on the `data-route` attribute on the Webflow page body.
- **Nested Folder Support**: Organize your pages and collections in subfolders (e.g., `src/pages/home/page-home.js`).
- **CSS Injection**: Import CSS files directly into your JavaScript; Vite handles the bundling and injection.
- **Global Logic**: Use `src/global.js` for code that should run on every page.
- **Shared Components**: Create reusable components in `src/components`.

## Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

## Folder Structure

```
/src
  /components   # Shared logic (e.g., greet.js)
  /pages        # Page-specific logic
    /home       # You can nest files
      page-home.js
      page-home.css
  /collections  # Collection-specific logic
    /event
      event.js
  /styles       # Global styles
  main.js       # The router (DO NOT EDIT unless changing routing logic)
```

## Webflow Setup

For every page in Webflow where you want to load specific code, add a custom attribute to the `<body>` element:

1.  Select the **Body** element.
2.  Go to the **Settings** panel (D).
3.  Add a **Custom Attribute**:
    *   **Name**: `data-route`
    *   **Value**: The name of your JS file (without extension).

**Examples:**
*   For `src/pages/home/page-home.js`, set `data-route="page-home"`.
*   For `src/collections/event/event.js`, set `data-route="collection-event"`.

---

## Script Embedding

### Option 1: Local Development

Use this method when you are developing locally. Changes will be reflected instantly (Hot Module Replacement).

1.  Run the local server:
    ```bash
    npm run dev
    ```
2.  In Webflow, go to **Project Settings** -> **Custom Code**.
3.  Add the following to the **Footer Code** section:

    ```html
    <!-- Local Development -->
    <script src="http://localhost:5173/dev-loader.js"></script>
    ```

    *Note: You must be viewing the published site on a machine that can access `localhost:5173`.*

### Option 2: Production Deployment

Use this method when you are ready to go live.

1.  Build the project:
    ```bash
    npm run build
    ```
    This will generate a `dist/main.js` file.

2.  Host the `dist/main.js` AND `dist/main.css` files on a CDN (e.g., JSDelivr, Netlify, Vercel, or your own server). **They must be in the same directory.**

3.  In Webflow, go to **Project Settings** -> **Custom Code**.
4.  Add the following to the **Footer Code** section (replacing the URL with your hosted file):

    ```html
    <!-- Production -->
    <script src="https://your-cdn-url.com/main.js"></script>
    ```
    *Note: `main.js` will automatically inject `main.css` from the same directory.*

## How it Works
## Swiper Slider

The boilerplate includes a pre-configured Swiper component.

1.  Import the initializer:
    ```javascript
    import { initSlider } from '../../components/slider';
    ```
2.  Initialize it on your element:
    ```javascript
    initSlider('.swiper');
    ```

The `src/main.js` file acts as a router. It reads the `data-route` attribute from the `<body>` tag and dynamically imports the matching module from `src/pages` or `src/collections`. It supports nested directories, so it will find `page-home.js` even if it's inside `src/pages/home/`.
