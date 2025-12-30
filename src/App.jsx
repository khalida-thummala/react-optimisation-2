import React, { useState, lazy, Suspense } from "react";

const HeavyComponent = lazy(() => import("./components/HeavyComponent"));

function App() {
  const [count, setCount] = useState(0);
  const [showHeavy, setShowHeavy] = useState(false);

  console.log("Parent rendered");

  return (
    <div style={{ padding: "20px" }}>
      <h1>React.memo & Lazy Loading Demo</h1>

      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increment Counter
      </button>

      <br /><br />

      <button onClick={() => setShowHeavy(true)}>
        Load Heavy Component
      </button>

      <br /><br />

      {showHeavy && (
        <Suspense fallback={<p>Loading heavy component...</p>}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  );
}

export default App;
