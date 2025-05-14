# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Prerequisites ##
Node v22 - https://www.nodejs.org/
Yarn installed: Once Node is installed, install yarn using: `npm install -g yarn`
For more info on Yarn, please see: https://yarnpkg.com/getting-started/install

The remaining dependencies will be installed for you using `yarn install`

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs **both** the app in development mode **and** the SCSS modules type generator concurrently. This is done via the concurrently dev package.

- Starts the React app at [http://localhost:3000](http://localhost:3000)
- Watches your SCSS modules and auto-generates `.d.ts` files for TypeScript support

The page will reload if you make edits. You will also see any lint errors in the console.

### `yarn begin`

Runs **only** the React app in development mode (no SCSS type generation).

### `yarn scss-types`

Runs the SCSS modules type generator in watch mode. This is useful if you want to generate types separately.

### `yarn test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `yarn eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## SCSS Modules and TypeScript

This project uses **SCSS modules** for component-level styling. To enable TypeScript autocompletion and type safety for SCSS classes, we use [`typed-scss-modules`](https://github.com/skovy/typed-scss-modules).

- When you run `yarn start`, the type generator watches your `src` folder and creates `.d.ts` files for every `.module.scss` file.
- If you add or rename SCSS classes, the types will update automatically.
- If you only want to run the type generator, use `yarn scss-types`.

## Component scaffolding

New components can be created via Node scaffolding. This creates a structure of a new component stored in the component's named folder, followed by these files:

src/theme/components/MyComponent/
 |- MyComponent.tsx
 |- MyComponent.module.scss
 |- MyComponent.storybook.tsx
 |- MyComponent.test.ts

To create a component this way, execute this command from bash: `yarn generate:component <component-name>` (without brackets). This runs a script from "generate-component.js" in the root folder to create your component.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
