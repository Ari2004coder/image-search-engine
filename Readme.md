# Imagine - The Image Search Engine

A clean, simple front-end web application that allows users to search for images using the [Unsplash API](https://unsplash.com/developers). Built entirely with vanilla HTML, CSS, and JavaScript.

## Features

- Search for any image using keywords.
- Displays a grid of high-quality images returned from Unsplash.
- "Show more" functionality to load additional pages of search results.
- Clicking on an image redirects you to the image's source page on Unsplash.

## Prerequisites

To run this project locally, you will need an Access Key from the Unsplash Developer API.

1. Create a developer account at [Unsplash Developers](https://unsplash.com/developers).
2. Create a new application.
3. Copy your Access Key.

## Setup and Installation

1. Clone this repository or download the source code files to your local machine.
2. In the root directory of the project, ensure you have a `config.js` file (this is used to keep your API key separate from the main logic).
3. Add your Unsplash Access Key to the `config.js` file:
   ```javascript
   const config = {
       ACCESS_KEY: "YOUR_UNSPLASH_ACCESS_KEY_HERE"
   };
   ```
4. Open `index.html` in your preferred web browser.


## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Unsplash API