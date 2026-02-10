import { useParams, Link } from "react-router-dom";

export default function Detail() {
  const { id } = useParams();

  return (
    <div className="bg-white border rounded-2xl p-6">
      <h2 className="text-2xl font-semibold">Детальная страница</h2>
      <p className="text-gray-600 mt-2">
        Роут: <span className="font-medium">/detail/:id</span>
      </p>

      <div className="mt-6 border rounded-xl p-4">
        <p className="text-gray-700">
          Сейчас открыт элемент с id: <span className="font-bold">{id}</span>
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <Link to="/" className="px-4 py-2 rounded-xl bg-blue-600 text-white">
          На главную
        </Link>
        <Link to="/contacts" className="px-4 py-2 rounded-xl border border-gray-300">
          Контакты
        </Link>
      </div>
    </div>
  );
}
