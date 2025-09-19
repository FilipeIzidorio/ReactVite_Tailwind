export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center">
      <h1 className="text-xl font-bold">Mini Projeto</h1>
      <ul className="flex space-x-6">
        <li className="hover:text-gray-200 cursor-pointer">Home</li>
        <li className="hover:text-gray-200 cursor-pointer">Sobre</li>
        <li className="hover:text-gray-200 cursor-pointer">Contato</li>
      </ul>
    </nav>
  );
}
