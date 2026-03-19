import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { ArrowLeft, Eye, EyeOff, Dog } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Preencha todos os campos.");
      return;
    }
    // Mock login logic
    if (email === "demo@4vetz.com" && password === "demo") {
      navigate("/dashboard");
    } else {
      // Just for preview purposes, always navigate
      navigate("/dashboard");
    }
  };

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="flex flex-col h-full bg-slate-50 relative"
    >
      {/* Header */}
      <div className="flex items-center px-4 py-4 h-16 bg-white shrink-0 border-b border-slate-100 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 text-[#07356C] font-bold text-lg">
          <Dog className="w-5 h-5 text-[#348EE1]" />
          4vetz
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col p-6 overflow-y-auto pt-8">
        <h1 className="text-3xl font-extrabold text-[#07356C] mb-8 tracking-tight">
          Bem-vindo de volta
        </h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-6 flex-1">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 block ml-1">
                E-mail
              </label>
              <Input
                type="email"
                placeholder="Digite seu e-mail"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5 relative">
              <label className="text-sm font-semibold text-slate-700 block ml-1">
                Senha
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Sua senha"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  error={error ? error : undefined}
                  className="pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-[10px] text-slate-400 p-1 hover:text-[#348EE1] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              <div className="flex justify-end pt-2">
                <a
                  href="#"
                  className="text-sm font-medium text-[#348EE1] hover:underline"
                >
                  Esqueci minha senha
                </a>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-8 pb-4">
            <Button type="submit" size="lg" className="w-full text-lg shadow-md">
              Entrar
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
