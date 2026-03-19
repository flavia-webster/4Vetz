import { useNavigate } from "react-router";
import { ArrowLeft, Save, Paperclip, Mic, Send, Stethoscope, Activity, Pill, Camera } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { motion } from "motion/react";

export function Consultation() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="flex flex-col h-full bg-slate-50 relative"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 h-16 bg-white shrink-0 sticky top-0 z-10 border-b border-slate-100 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-[#07356C] text-lg">Consulta Rex</h1>
          <span className="text-[10px] text-slate-500 font-medium">18 Mar 2024</span>
        </div>
        <Button size="sm" variant="ghost" className="gap-2 -mr-2 text-[#348EE1]">
          <Save className="w-4 h-4" />
          <span className="hidden sm:inline">Salvar</span>
        </Button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 pb-24">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
          <Accordion type="multiple" defaultValue={["sinais", "exames", "prescricoes"]} className="w-full">
            <AccordionItem value="sinais" className="border-slate-100 px-4">
              <AccordionTrigger className="hover:no-underline py-4 text-[#07356C]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#348EE1]">
                    <Activity className="w-4 h-4" />
                  </div>
                  <span className="font-bold">Sinais Clínicos</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-6 px-11 space-y-3">
                <p>Animal apresenta apatia e leve prurido na região dorsal há cerca de 3 dias.</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">Apatia</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">Prurido</span>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="exames" className="border-slate-100 px-4">
              <AccordionTrigger className="hover:no-underline py-4 text-[#07356C]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#348EE1]">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <span className="font-bold">Exame Físico</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-6 px-11 space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block mb-1">Temperatura</span>
                    <span className="text-sm font-medium text-slate-800">38.9 °C</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block mb-1">Freq. Cardíaca</span>
                    <span className="text-sm font-medium text-slate-800">80 bpm</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block mb-1">Freq. Respiratória</span>
                    <span className="text-sm font-medium text-slate-800">24 mpm</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold block mb-1">Mucosas</span>
                    <span className="text-sm font-medium text-slate-800">Normocoradas</span>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="prescricoes" className="border-none px-4">
              <AccordionTrigger className="hover:no-underline py-4 text-[#07356C]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#348EE1]">
                    <Pill className="w-4 h-4" />
                  </div>
                  <span className="font-bold">Prescrições</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-6 px-11 space-y-3">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-2">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-slate-800 text-sm">Apoquel 16mg</span>
                    <span className="text-xs text-[#348EE1] font-semibold">1 cx</span>
                  </div>
                  <p className="text-xs text-slate-500">1 comprimido via oral a cada 12 horas por 14 dias.</p>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2 border-dashed border-2">
                  + Adicionar Medicamento
                </Button>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {/* Bottom Bar Input */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-3 flex gap-2 items-end z-20">
        <button className="p-3 text-slate-400 hover:text-[#348EE1] bg-slate-50 rounded-full transition-colors shrink-0">
          <Paperclip className="w-5 h-5" />
        </button>
        <button className="p-3 text-slate-400 hover:text-[#348EE1] bg-slate-50 rounded-full transition-colors shrink-0">
          <Camera className="w-5 h-5" />
        </button>
        
        <div className="flex-1 bg-slate-50 rounded-2xl flex items-end border border-slate-200 focus-within:border-[#348EE1] focus-within:ring-1 focus-within:ring-[#348EE1] transition-all">
          <textarea 
            placeholder="Anotação clínica..."
            className="w-full bg-transparent p-3 max-h-32 min-h-[44px] resize-none outline-none text-sm text-slate-700"
            rows={1}
          />
        </div>

        <button className="p-3 bg-[#348EE1] text-white rounded-full hover:bg-[#2A75BA] transition-colors shrink-0 shadow-md">
          <Mic className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}
