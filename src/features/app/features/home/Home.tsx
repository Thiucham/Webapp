import { useNavigate } from "react-router";

const collections = [
  { label: "Hiuna Khomlui", to: "/app/Hiuna-Khomlui/AllList" },
  { label: "Khristen Madui Lui", to: "/app/Khristen-Madui-Lui/AllList" },
  { label: "Luisan", to: "/app/Luisan/AllList" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto flex min-h-full w-full max-w-page flex-col items-center justify-center px-4 py-12 text-center">
      <h1 className="text-title tracking-tight text-ink">THIUCHAM</h1>

      <p className="mt-2 text-body text-ink-muted">Choose a collection</p>

      <div className="mt-8 flex w-full max-w-md flex-col gap-3">
        {collections.map((item) => (
          <button
            key={item.to}
            type="button"
            onClick={() => navigate(item.to)}
            className="w-full cursor-pointer rounded-card border border-border bg-brand px-5 py-3.5 text-h5 text-brand-ink shadow-card transition-all hover:-translate-y-0.5 hover:bg-brand-hover active:translate-y-0"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
