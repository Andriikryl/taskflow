"use client";

import { useState } from "react";

export default function ClientExample() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h2>Client Component</h2>

      <p>Count: {count}</p>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </button>
    </section>
  );
}