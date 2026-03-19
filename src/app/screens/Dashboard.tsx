import { useState } from "react";
import { Menu, Search, Clock, Users, Plus, Dog, Cat, FileText, ChevronRight } from "lucide-react";
import { Drawer } from "../components/ui/drawer";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useNavigate } from "react-router";

export function Dashboard() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <div className="flex flex-col gap-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input className="pl-9" placeholder="Pesquisar paciente..." />
          </div>

          <div className="space-y-1">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
              Atendimentos Recentes
            </h3>
            <button className="w-full flex items-center gap-3 p-2 hover:bg-slate-100 rounded-lg text-left transition-colors">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#348EE1]">
                <Dog className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-700">Rex</p>
                <p className="text-xs text-slate-500">Hoje, 09:30 - Retorno</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 p-2 hover:bg-slate-100 rounded-lg text-left transition-colors">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
                <Cat className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-700">Mia</p>
                <p className="text-xs text-slate-500">Ontem - Vacina</p>
              </div>
            </button>
          </div>

          <div className="mt-auto">
            <Button className="w-full gap-2" size="lg">
              <Plus className="w-5 h-5" />
              Novo Atendimento
            </Button>
          </div>
        </div>
      </Drawer>

      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 h-16 bg-[#348EE1] text-white shrink-0 sticky top-0 z-10 shadow-md">
        <button
          onClick={() => setDrawerOpen(true)}
          className="p-2 -ml-2 text-white/90 hover:bg-white/10 rounded-full transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex-1 flex items-center justify-center truncate px-2">
          <div className="flex flex-col items-center">
            <h1 className="font-bold text-lg truncate">Rex</h1>
            <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-medium">
              Em atendimento
            </span>
          </div>
        </div>
        <div className="w-10" /> {/* Spacer for centering */}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto bg-slate-50 p-4">
        <Tabs defaultValue="dados" className="w-full h-full flex flex-col gap-4">
          <TabsList className="grid w-full grid-cols-2 bg-slate-200/50 p-1 rounded-xl">
            <TabsTrigger value="dados" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#348EE1] data-[state=active]:shadow-sm transition-all py-2">
              Dados do Paciente
            </TabsTrigger>
            <TabsTrigger value="historico" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#348EE1] data-[state=active]:shadow-sm transition-all py-2">
              Histórico
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dados" className="flex-1 space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center border-2 border-blue-100">
                  <Dog className="w-8 h-8 text-[#348EE1]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Rex</h2>
                  <p className="text-sm text-slate-500 font-medium">Golden Retriever • 3 anos</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-xs text-slate-400 font-semibold mb-1">PESO</p>
                  <p className="font-bold text-slate-700">32.5 kg</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-xs text-slate-400 font-semibold mb-1">SEXO</p>
                  <p className="font-bold text-slate-700">Macho (Intacto)</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 col-span-2">
                  <p className="text-xs text-slate-400 font-semibold mb-1">TUTOR</p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center">
                      <Users className="w-3 h-3 text-slate-500" />
                    </div>
                    <p className="font-semibold text-sm text-slate-700">Mariana Silva</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">
                Alertas Médicos
              </h3>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-full border border-red-100">
                  Alérgico a Penicilina
                </span>
                <span className="px-3 py-1 bg-amber-50 text-amber-600 text-xs font-bold rounded-full border border-amber-100">
                  Agressivo ao toque
                </span>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="historico" className="flex-1">
            <div className="relative border-l-2 border-slate-200 ml-4 space-y-6 pb-6 mt-2">
              
              {/* Timeline Item */}
              <div className="relative pl-6">
                <div className="absolute w-4 h-4 bg-[#348EE1] rounded-full left-[-9px] top-1 border-4 border-slate-50" />
                <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-800">Hoje, 09:30</h4>
                    <span className="text-xs font-semibold text-[#348EE1] bg-blue-50 px-2 py-1 rounded-md">
                      Em andamento
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">Consulta de rotina e vacinação anual.</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-between group"
                    onClick={() => navigate("/consultation/123")}
                  >
                    <span>Continuar Atendimento</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#348EE1] transition-colors" />
                  </Button>
                </div>
              </div>

              {/* Timeline Item */}
              <div className="relative pl-6">
                <div className="absolute w-4 h-4 bg-slate-300 rounded-full left-[-9px] top-1 border-4 border-slate-50" />
                <div className="bg-white rounded-xl p-4 border border-slate-100 opacity-80">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-800 text-sm">12 Fev 2024</h4>
                    <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      Dra. Camila
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">Retorno para checagem de dermatite. Prescrito shampoo antialérgico.</p>
                </div>
              </div>

            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
