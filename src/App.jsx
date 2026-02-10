import "./App.css";
import { Link, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Contacts from "./pages/Contacts";
import Detail from "./pages/Detail";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <h1 className="font-bold text-xl">My Router App</h1>

          <nav className="flex gap-4">
            <Link className="text-blue-600 hover:underline" to="/">
              Главная
            </Link>
            <Link className="text-blue-600 hover:underline" to="/contacts">
              Контакты
            </Link>
            <Link className="text-blue-600 hover:underline" to="/detail/1">
              Detail/1
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
