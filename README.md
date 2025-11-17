# React Pokemon App

A React application for browsing and viewing Pokemon details using the PokeAPI.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Features

- 🔍 **Search Functionality** - Search for Pokemon by name
- 📄 **Pagination** - Browse through Pokemon with easy pagination
- 📱 **Responsive Design** - Works on all device sizes
- ♿ **Accessibility** - ARIA labels and semantic HTML for better accessibility
- 🎨 **Modern UI** - Clean and intuitive interface
- 💾 **Persistent State** - Remembers your last viewed page

## Recent Improvements

This branch includes the following enhancements:

### Performance Optimizations
- Fixed async forEach issue by using `Promise.all()` for parallel API requests
- Implemented `useMemo` for efficient search filtering
- Added `useCallback` to prevent unnecessary re-renders
- Optimized component rendering with proper React patterns

### Code Quality
- Added PropTypes validation for all components
- Improved error handling with try-catch blocks
- Added loading states for better UX
- Fixed ESLint warnings (href, class vs className)
- Replaced array index keys with unique Pokemon IDs

### Accessibility Improvements
- Added proper ARIA labels to interactive elements
- Converted divs to semantic HTML (article, section, nav)
- Improved image alt text descriptions
- Added aria-current for pagination
- Better keyboard navigation support

### New Features
- Search bar to filter Pokemon by name
- Error boundary handling
- Loading spinners for async operations
- Better empty state handling

### Bug Fixes
- Fixed React Router Link usage in breadcrumb navigation
- Fixed useEffect dependency warnings
- Improved safe property access with optional chaining
- Better state initialization from localStorage

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
