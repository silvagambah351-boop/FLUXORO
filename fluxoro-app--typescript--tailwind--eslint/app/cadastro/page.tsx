"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function Cadastro() {
  const [empresa, setEmpresa] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  async function cadastrar(e: React.FormEvent) {
    e.preventDefault();
    setMensagem("Criando sua conta...");

    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email,
      password: senha,
      options: {
        data: { empresa },
      },
    });

    setMensagem(
      error ? error.message : "Cadastro realizado! Verifique seu e-mail."
    );
  }

  return (
    <main className="min-h-screen bg-[#080D18] text-white flex items-center justify-center p-6">
      <form onSubmit={cadastrar} className="w-full max-w-md space-y-5 rounded-2xl border border-white/10 bg-[#101827] p-8">
        <h1 className="text-3xl font-bold">FLUXORO</h1>
        <p className="text-gray-400">Crie sua conta empresarial</p>

        <input className="w-full rounded-lg bg-white/10 p-3" placeholder="Nome da empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} required />

        <input className="w-full rounded-lg bg-white/10 p-3" type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <input className="w-full rounded-lg bg-white/10 p-3" type="password" placeholder="Senha (mínimo 6 caracteres)" value={senha} onChange={(e) => setSenha(e.target.value)} minLength={6} required />

        <button className="w-full rounded-lg bg-[#25DDA0] p-3 font-bold text-[#080D18]" type="submit">
          Criar minha conta
        </button>

        <p className="text-sm text-gray-300">{mensagem}</p>
      </form>
    </main>
  );
} 