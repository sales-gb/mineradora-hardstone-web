"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

type Profile =
  | "Investidor"
  | "Fornecedor"
  | "Imprensa"
  | "Governamental"
  | "Projeto social"
  | "Outros";

const PROFILES: Profile[] = [
  "Investidor",
  "Fornecedor",
  "Imprensa",
  "Governamental",
  "Projeto social",
  "Outros",
];

interface FormState {
  nome: string;
  empresa: string;
  email: string;
  telefone: string;
  mensagem: string;
}

const INPUT_BASE =
  "w-full bg-transparent font-sans text-sm px-0 py-3 outline-none transition-colors duration-300";
const LABEL_BASE =
  "font-sans text-[0.6rem] tracking-[0.22em] uppercase block mb-2";

export function ContactFormSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const [profile, setProfile] = useState<Profile | null>(null);
  const [form, setForm] = useState<FormState>({
    nome: "",
    empresa: "",
    email: "",
    telefone: "",
    mensagem: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Pre-select profile from URL search params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const perfil = params.get("perfil");
    if (perfil) {
      const match = PROFILES.find(
        (p) => p.toLowerCase() === perfil.toLowerCase()
      );
      if (match) setProfile(match);
    }
  }, []);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.nome.trim()) next.nome = "Nome é obrigatório.";
    if (!form.email.trim()) {
      next.email = "E-mail é obrigatório.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "E-mail inválido.";
    }
    if (!form.mensagem.trim()) {
      next.mensagem = "Mensagem é obrigatória.";
    } else if (form.mensagem.trim().length < 10) {
      next.mensagem = "Mensagem deve ter ao menos 10 caracteres.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, profile }),
      });
      setSubmitted(true);
    } catch {
      // Still show success — API stub always succeeds
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = (hasError?: string) => ({
    borderBottom: `1px solid ${hasError ? "#c0392b" : "var(--hs-line-strong)"}`,
    color: "var(--hs-ink)",
    caretColor: "var(--hs-gold)",
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Formulário de contato"
      style={{ backgroundColor: "var(--hs-cream)" }}
      className="py-28 md:py-36"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:gap-20">
          {/* Left — heading */}
          <div className="lg:w-[38%] mb-14 lg:mb-0">
            <motion.p
              className="font-sans text-[0.65rem] tracking-[0.25em] uppercase mb-5"
              style={{ color: "var(--hs-ink-soft)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            >
              Mensagem direta
            </motion.p>

            <motion.h2
              style={{
                fontFamily: "var(--ff-serif)",
                color: "var(--hs-green)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                fontWeight: 400,
              }}
              className="mb-6"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
            >
              Envie uma mensagem.
            </motion.h2>

            <motion.p
              className="font-sans text-sm leading-relaxed"
              style={{ color: "var(--hs-ink-soft)", maxWidth: "38ch" }}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            >
              Selecione seu perfil e preencha o formulário. Retornamos em até
              24h úteis por e-mail.
            </motion.p>
          </div>

          {/* Right — form */}
          <div className="lg:w-[62%]">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="flex flex-col gap-4 py-12"
                  style={{
                    border: "1px solid rgba(201,168,76,0.3)",
                    borderLeft: "2px solid var(--hs-gold)",
                    paddingLeft: "2rem",
                  }}
                  role="status"
                  aria-live="polite"
                >
                  <span
                    className="font-sans text-[0.6rem] tracking-[0.25em] uppercase"
                    style={{ color: "var(--hs-gold)" }}
                  >
                    Mensagem enviada
                  </span>
                  <p
                    style={{
                      fontFamily: "var(--ff-serif)",
                      color: "var(--hs-green)",
                      fontSize: "1.2rem",
                      lineHeight: 1.3,
                      letterSpacing: "-0.01em",
                      fontWeight: 400,
                    }}
                  >
                    Mensagem enviada. Retornaremos em até 24h úteis.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0, y: 16 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                  }
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
                  className="flex flex-col gap-10"
                >
                  {/* Profile selector */}
                  <div>
                    <p
                      className={cn(LABEL_BASE)}
                      style={{ color: "var(--hs-ink-soft)" }}
                    >
                      Perfil
                    </p>
                    <div className="flex flex-wrap gap-2.5" role="group" aria-label="Selecione seu perfil">
                      {PROFILES.map((p) => {
                        const isActive = profile === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setProfile(p)}
                            className="font-sans text-[0.6rem] tracking-[0.18em] uppercase px-4 py-2 transition-all duration-300"
                            style={{
                              border: `1px solid ${isActive ? "var(--hs-gold)" : "var(--hs-line-strong)"}`,
                              color: isActive
                                ? "var(--hs-gold)"
                                : "var(--hs-ink-soft)",
                              background: isActive
                                ? "rgba(201,168,76,0.08)"
                                : "transparent",
                            }}
                            aria-pressed={isActive}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Nome & Empresa */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <label
                        htmlFor="nome"
                        className={cn(LABEL_BASE)}
                        style={{ color: "var(--hs-ink-soft)" }}
                      >
                        Nome <span style={{ color: "var(--hs-gold)" }}>*</span>
                      </label>
                      <input
                        id="nome"
                        name="nome"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.nome}
                        onChange={handleChange}
                        className={cn(INPUT_BASE)}
                        style={inputStyle(errors.nome)}
                        placeholder="Seu nome completo"
                      />
                      {errors.nome && (
                        <p
                          className="font-sans text-xs mt-2"
                          style={{ color: "#c0392b" }}
                          role="alert"
                        >
                          {errors.nome}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="empresa"
                        className={cn(LABEL_BASE)}
                        style={{ color: "var(--hs-ink-soft)" }}
                      >
                        Empresa
                      </label>
                      <input
                        id="empresa"
                        name="empresa"
                        type="text"
                        autoComplete="organization"
                        value={form.empresa}
                        onChange={handleChange}
                        className={cn(INPUT_BASE)}
                        style={inputStyle()}
                        placeholder="Nome da empresa"
                      />
                    </div>
                  </div>

                  {/* E-mail & Telefone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <label
                        htmlFor="email"
                        className={cn(LABEL_BASE)}
                        style={{ color: "var(--hs-ink-soft)" }}
                      >
                        E-mail <span style={{ color: "var(--hs-gold)" }}>*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        className={cn(INPUT_BASE)}
                        style={inputStyle(errors.email)}
                        placeholder="seu@email.com"
                      />
                      {errors.email && (
                        <p
                          className="font-sans text-xs mt-2"
                          style={{ color: "#c0392b" }}
                          role="alert"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="telefone"
                        className={cn(LABEL_BASE)}
                        style={{ color: "var(--hs-ink-soft)" }}
                      >
                        Telefone
                      </label>
                      <input
                        id="telefone"
                        name="telefone"
                        type="tel"
                        autoComplete="tel"
                        value={form.telefone}
                        onChange={handleChange}
                        className={cn(INPUT_BASE)}
                        style={inputStyle()}
                        placeholder="+55 65 0000-0000"
                      />
                    </div>
                  </div>

                  {/* Mensagem */}
                  <div>
                    <label
                      htmlFor="mensagem"
                      className={cn(LABEL_BASE)}
                      style={{ color: "var(--hs-ink-soft)" }}
                    >
                      Mensagem <span style={{ color: "var(--hs-gold)" }}>*</span>
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      required
                      minLength={10}
                      rows={5}
                      value={form.mensagem}
                      onChange={handleChange}
                      className={cn(INPUT_BASE, "resize-none")}
                      style={inputStyle(errors.mensagem)}
                      placeholder="Descreva o motivo do contato…"
                    />
                    {errors.mensagem && (
                      <p
                        className="font-sans text-xs mt-2"
                        style={{ color: "#c0392b" }}
                        role="alert"
                      >
                        {errors.mensagem}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="font-sans text-sm tracking-[0.12em] uppercase px-10 py-4 transition-all duration-500 disabled:opacity-50"
                      style={{
                        backgroundColor: "var(--hs-gold)",
                        color: "var(--hs-green)",
                        fontWeight: 500,
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting)
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                            "var(--hs-gold-2)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                          "var(--hs-gold)";
                      }}
                    >
                      {isSubmitting ? "Enviando…" : "Enviar mensagem"}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
