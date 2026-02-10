import { Link } from "react-router-dom";

export default function Home() {
  const items = [
    { id: 1, title: "Товар 1" },
    { id: 2, title: "Товар 2" },
    { id: 3, title: "Товар 3" },
  ];

  return (
    <div className="bg-white border rounded-2xl p-6">
      <h2 className="text-2xl font-semibold">Главная страница</h2>
      <p className="text-gray-600 mt-2">
        Нажми на элемент, чтобы перейти на детальную страницу.
      </p>

      <div className="mt-6 grid gap-3">
        {items.map((item) => (
          <Link key={item.id} to={`/detail/${item.id}`} className="border rounded-xl p-4 hover:bg-gray-50 transition">
            {item.title} → открыть /detail/{item.id}
          </Link>
        ))}
      </div>
    </div>
  );
}
