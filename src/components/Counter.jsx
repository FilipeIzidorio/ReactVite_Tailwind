import { useState } from "react";

export default function Counter() {
  // Estado inicial começa em 0
  const [count, setCount] = useState(0);

  return (
    <div className="text-center mt-10">
      <h2 className="text-xl font-bold">Contador</h2>

      {/* Mostra o número atual no front */}
      <p className="text-lg mb-4">Número atual: {count}</p>

      {/* Botão que incrementa */}
      <button
        onClick={() => setCount(count + 1)}  // cada clique soma +1
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Incrementar {count}
      </button>
    </div>
  );
}
