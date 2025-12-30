import React from "react";

const HeavyComponent = () => {
  console.log("🔥 HeavyComponent rendered");

  // Simulate heavy computation
  let total = 0;
  for (let i = 0; i < 100000000; i++) {
    total += i;
  }

  return (
    <div style={{ padding: "20px", border: "2px solid red" }}>
      <h2>Heavy Component</h2>
      <p>This component is expensive to render.</p>
    </div>
  );
};

export default React.memo(HeavyComponent);
