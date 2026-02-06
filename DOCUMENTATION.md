# Development Documentation

## 1. Component Hierarchy & Architecture

I adopted a modular component-based architecture to ensure separation of concerns and maintainability.

- **App.jsx:** Acts as the main controller. It integrates the custom hook and manages the layout.
- **components/ProductTable.jsx:** A pure presentational component responsible for rendering the table structure.
- **components/ProductRow.jsx:** Handles the logic for individual rows, specifically the "Edit Mode" state. This isolates re-renders to the specific row being edited rather than re-rendering the entire table.
- **hooks/useProductSearch.js:** Encapsulates the data fetching logic, state management (products, loading, error), and pagination logic. This makes the data layer reusable and testable.

## 2. Key Technical Decisions

- **Intersection Observer for Infinite Scroll:**
  Instead of listening to the `scroll` event (which fires continuously and can degrade performance), I used the `IntersectionObserver` API. This API efficiently detects when the user reaches the bottom of the list (by watching a sentinel element) and triggers the data fetch only when necessary.

- **Optimistic UI for Editing:**
  For the editable title feature, I implemented an optimistic update pattern. When a user saves a title, the local state updates immediately to provide instant feedback, rather than waiting for a server round-trip (simulated).

## 3. Challenges & Solutions

- **Challenge:** React 18's Strict Mode causes `useEffect` to fire twice during development, which initially caused duplicate data fetching.
- **Solution:** I implemented a cleanup function in the `useEffect` hook and ensured the API call logic correctly handles the component mounting lifecycle to prevent duplicate network requests.
