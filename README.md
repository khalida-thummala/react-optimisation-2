# React.memo & Lazy Loading Demo

## Objective
Demonstrate performance optimization using:
- React.memo
- React.lazy & Suspense

## Features
- Parent component with counter state
- Heavy child component lazy loaded
- Heavy component wrapped with React.memo
- Heavy component does NOT re-render on parent state updates

## How to Verify
1. Open browser console
2. Click "Load Heavy Component"
   - "HeavyComponent rendered" logs once
3. Increment counter
   - Only parent re-renders
   - Heavy component does NOT re-render

## Note
React.StrictMode may cause double logs in development mode.
This does not happen in production build.
