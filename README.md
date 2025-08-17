# React Blog Management Dashboard

A responsive and feature-rich blog management dashboard built with React, TypeScript, and Material-UI v5. This project provides a complete front-end solution for CRUD (Create, Read, Update, Delete) operations on blog posts, with all data managed in the browser's `localStorage`.

## ✨ Features

-   **Full CRUD Functionality**: Create, read, update, and delete blog posts through an intuitive UI.
-   **Clean Architecture**: Business logic is separated into a dedicated `BlogService` for easy maintenance and scalability.
-   **Responsive Design**: The layout is fully responsive and works seamlessly on desktop, tablet, and mobile devices.
-   **Rich Data Table**:
    -   **Search**: Filter posts instantly by title or author.
    -   **Sorting**: Sort posts by title or creation date.
    -   **Pagination**: Efficiently navigate through a large number of posts.
-   **Intuitive Navigation**: Click on any table row to navigate to the detailed post view page.
-   **Advanced Theme Toggle**: Switch between **Light**, **Dark**, and **System** themes using Material-UI's built-in `useColorScheme`.
-   **Data Persistence**: All blog data is saved in `localStorage`, so your posts persist across browser refreshes.
-   **Type-Safe**: Built with TypeScript for a robust and error-free development experience.

## 🛠️ Tech Stack

-   **Framework**: React 19
-   **Build Tool**: Vite
-   **Language**: TypeScript
-   **UI Library**: Material-UI v7
-   **Routing**: React Router v7
-   **Package Manager**: pnpm

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

-   [Node.js](https://nodejs.org/) (v18.x or later is recommended)
-   [pnpm](https://pnpm.io/installation)

If you don't have pnpm installed, you can install it globally via npm:
```sh
npm install -g pnpm
```

## 🚀 Getting Started

Follow these steps to get the project up and running on your local machine.

### 1. Install Dependencies

Use `pnpm` to install all the required packages. `pnpm` is highly efficient as it creates a content-addressable store to save disk space and boost installation speed.

```sh
pnpm install
```

### 2. Run the Development Server

Start the Vite development server. This command will launch the application in development mode with hot-reloading enabled.

```sh
pnpm dev
```

The application should now be running on **http://localhost:5173** (or the next available port).

## 📦 Available Scripts

This project comes with a few pre-configured scripts:

-   `pnpm dev`: Runs the app in development mode.
-   `pnpm build`: Bundles the app into static files for production. The output is placed in the `dist/` directory.
-   `pnpm preview`: Serves the production build locally to preview it before deployment.
-   `pnpm lint`: Runs ESLint to check for code quality and style issues.

## 📁 Project Structure

Here is a brief overview of the key files and directories in this project:

```
/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── DeleteConfirmation.tsx
│   │   ├── PostForm.tsx
│   │   └── ThemeToggleButton.tsx
│   ├── pages/            # Page-level components
│   │   ├── DashboardPage.tsx
│   │   └── PostViewPage.tsx
│   ├── services/         # Business logic and data management
│   │   └── BlogService.ts
│   ├── App.tsx           # Main app component with routing and theme provider
│   ├── main.tsx          # Application entry point
│   ├── mockData.ts       # Initial seed data for the blog
│   └── types.ts          # TypeScript type definitions
├── package.json
├── pnpm-lock.yaml
└── pnpm-workspace.yaml
```