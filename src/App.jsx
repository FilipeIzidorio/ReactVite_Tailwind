import Navbar from "./components/Navbar";
import Card from "./components/Card";
import Counter from "./components/Counter";

function App() {
  return (
    <div className="h-screen w-screen bg-gray-100 flex flex-col">
      {/* Navbar fixa no topo */}
      <Navbar />

      {/* Conteúdo central */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
        <Card />
        <Counter />
      </main>

      {/* Rodapé opcional */}
      <footer className="bg-gray-800 text-white text-center py-4">
        <p>© 2025 Meu Projeto React + Tailwind</p>
      </footer>
    </div>
  );
}

export default App;
