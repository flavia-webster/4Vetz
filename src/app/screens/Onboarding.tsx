import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Dog } from "lucide-react";
import { motion } from "motion/react";

export function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Background or subtle illustration */}
      <div className="absolute inset-0 bg-blue-50/50 -z-10" />

      {/* Main Content - Safe Zone */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-[#348EE1] to-[#07356C] rounded-3xl flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Dog className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#07356C]">
            4vetz
          </h1>
          <p className="text-slate-500 text-center max-w-xs mt-2 text-sm leading-relaxed">
            Gestão clínica veterinária e petshops, na palma da sua mão.
          </p>
        </motion.div>
      </div>

      {/* Bottom Actions */}
      <div className="p-6 flex flex-col gap-4 pb-10 mt-auto bg-gradient-to-t from-white via-white to-transparent pt-12">
        <Button
          size="lg"
          className="w-full text-lg shadow-md"
          onClick={() => navigate("/login")}
        >
          Fazer login
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="w-full text-lg border-2 bg-transparent"
        >
          Criar conta
        </Button>
      </div>
    </div>
  );
}
