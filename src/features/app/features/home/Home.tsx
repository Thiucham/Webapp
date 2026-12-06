import { useNavigate } from "react-router";

const collections = [
  { label: "Hiuna Khomlui", to: "/app/Hiuna-Khomlui/AllList" },
  { label: "Khristen Madui Lui", to: "/app/Khristen-Madui-Lui/AllList" },
  { label: "Luisan", to: "/app/Luisan/AllList" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center px-4 py-4 text-center">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-[#1c1d7b]">
        THIUCHAM
      </h1>

      <p className="text-xl text-gray-500">Choose a collection</p>

      <div className="mt-8 flex w-full max-w-md flex-col gap-2">
        {collections.map((item) => (
          <button
            key={item.to}
            type="button"
            onClick={() => navigate(item.to)}
            className="w-full cursor-pointer rounded-3xl border border-gray-200 bg-white px-4 py-3 text-left text-xl hover:bg-gray-100"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
