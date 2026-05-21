import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{ backgroundColor: "oklch(0.13 0.025 145)" }}
      className="min-h-screen flex flex-col items-center justify-center px-6"
    >
      <span
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "clamp(6rem, 15vw, 12rem)",
          color: "oklch(0.20 0.035 145)",
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
        aria-hidden
      >
        404
      </span>
      <h1
        style={{
          fontFamily: "Georgia, serif",
          color: "oklch(0.97 0.005 80)",
          fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
          marginTop: "1.5rem",
          letterSpacing: "-0.02em",
        }}
      >
        Página não encontrada.
      </h1>
      <p
        style={{ color: "oklch(0.55 0.04 145)", marginTop: "0.75rem" }}
        className="text-sm"
      >
        O endereço que você acessou não existe ou foi removido.
      </p>
      <Link
        href="/"
        className="btn-ghost mt-10 text-sm"
        style={{
          color: "oklch(0.75 0.12 82)",
          fontFamily: "HelveticaNeue, Helvetica Neue, sans-serif",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontSize: "0.75rem",
        }}
      >
        Voltar ao início
      </Link>
    </main>
  );
}
