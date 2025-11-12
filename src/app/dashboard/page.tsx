"use client";

import { useState } from "react";
import { 
  Home, 
  Apple, 
  Dumbbell, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Settings,
  Plus,
  Target,
  Flame,
  Activity,
  Calendar,
  Award,
  ChevronRight
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("inicio");
  const [showAddFood, setShowAddFood] = useState(false);
  const [showAddWorkout, setShowAddWorkout] = useState(false);

  // Dados mockados do usuário
  const userData = {
    name: "Maria",
    weight: 72,
    targetWeight: 65,
    height: 165,
    age: 28,
    goal: "Perda de peso",
    dailyCalories: 1800,
    consumedCalories: 1450,
    burnedCalories: 320
  };

  const todayMeals = [
    { name: "Café da manhã", items: ["Tapioca com queijo", "Café com leite"], calories: 380 },
    { name: "Almoço", items: ["Arroz integral", "Frango grelhado", "Salada"], calories: 650 },
    { name: "Lanche", items: ["Iogurte natural", "Granola"], calories: 220 },
    { name: "Jantar", items: ["Sopa de legumes"], calories: 200 }
  ];

  const workouts = [
    { name: "Treino de Pernas", type: "Musculação", duration: "45 min", calories: 320, exercises: ["Agachamento", "Leg Press", "Cadeira Extensora"] },
    { name: "Cardio HIIT", type: "Cardio", duration: "30 min", calories: 280, exercises: ["Burpees", "Mountain Climbers", "Jumping Jacks"] },
    { name: "Yoga Matinal", type: "Yoga", duration: "20 min", calories: 120, exercises: ["Saudação ao Sol", "Guerreiro", "Árvore"] }
  ];

  const progressData = [
    { week: "Sem 1", weight: 75 },
    { week: "Sem 2", weight: 74 },
    { week: "Sem 3", weight: 73.5 },
    { week: "Sem 4", weight: 72 }
  ];

  const communityPosts = [
    { user: "João Silva", text: "Perdi 3kg esse mês! Foco total 💪", likes: 24, time: "2h atrás" },
    { user: "Ana Costa", text: "Alguém tem receita de bolo fit de chocolate?", likes: 15, time: "4h atrás" },
    { user: "Carlos Mendes", text: "Batendo meta de 10k passos todo dia!", likes: 31, time: "6h atrás" }
  ];

  const articles = [
    { title: "10 Alimentos Brasileiros que Aceleram o Metabolismo", category: "Nutrição", readTime: "5 min" },
    { title: "Como Montar um Prato Equilibrado", category: "Dieta", readTime: "7 min" },
    { title: "Treino em Casa: Exercícios sem Equipamento", category: "Fitness", readTime: "10 min" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40 backdrop-blur-sm bg-white/90">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                VidaSaudável
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 hidden sm:block">Olá, {userData.name}! 👋</span>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <Card className="p-4 sticky top-24">
              <nav className="space-y-2">
                {[
                  { id: "inicio", icon: Home, label: "Início" },
                  { id: "dieta", icon: Apple, label: "Dieta" },
                  { id: "treinos", icon: Dumbbell, label: "Treinos" },
                  { id: "progresso", icon: TrendingUp, label: "Progresso" },
                  { id: "comunidade", icon: Users, label: "Comunidade" },
                  { id: "conteudo", icon: BookOpen, label: "Conteúdo" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === item.id
                        ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {/* Início */}
            {activeTab === "inicio" && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="p-4 bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <Target className="w-8 h-8 opacity-80" />
                      <span className="text-2xl font-bold">{userData.weight}kg</span>
                    </div>
                    <p className="text-sm opacity-90">Peso Atual</p>
                    <p className="text-xs opacity-75 mt-1">Meta: {userData.targetWeight}kg</p>
                  </Card>

                  <Card className="p-4 bg-gradient-to-br from-orange-500 to-pink-600 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <Flame className="w-8 h-8 opacity-80" />
                      <span className="text-2xl font-bold">{userData.consumedCalories}</span>
                    </div>
                    <p className="text-sm opacity-90">Calorias Hoje</p>
                    <p className="text-xs opacity-75 mt-1">Meta: {userData.dailyCalories} kcal</p>
                  </Card>

                  <Card className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <Activity className="w-8 h-8 opacity-80" />
                      <span className="text-2xl font-bold">{userData.burnedCalories}</span>
                    </div>
                    <p className="text-sm opacity-90">Calorias Queimadas</p>
                    <p className="text-xs opacity-75 mt-1">Exercícios hoje</p>
                  </Card>

                  <Card className="p-4 bg-gradient-to-br from-purple-500 to-pink-600 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <Award className="w-8 h-8 opacity-80" />
                      <span className="text-2xl font-bold">12</span>
                    </div>
                    <p className="text-sm opacity-90">Dias de Sequência</p>
                    <p className="text-xs opacity-75 mt-1">Continue assim! 🔥</p>
                  </Card>
                </div>

                {/* Progresso Diário */}
                <Card className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Progresso de Hoje</h2>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Calorias</span>
                        <span className="font-semibold">{userData.consumedCalories} / {userData.dailyCalories} kcal</span>
                      </div>
                      <Progress value={(userData.consumedCalories / userData.dailyCalories) * 100} className="h-3" />
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-2">
                      <div className="text-center p-3 bg-emerald-50 rounded-xl">
                        <p className="text-2xl font-bold text-emerald-600">65g</p>
                        <p className="text-xs text-gray-600">Proteína</p>
                        <Progress value={75} className="h-1 mt-2" />
                      </div>
                      <div className="text-center p-3 bg-orange-50 rounded-xl">
                        <p className="text-2xl font-bold text-orange-600">180g</p>
                        <p className="text-xs text-gray-600">Carboidratos</p>
                        <Progress value={85} className="h-1 mt-2" />
                      </div>
                      <div className="text-center p-3 bg-blue-50 rounded-xl">
                        <p className="text-2xl font-bold text-blue-600">45g</p>
                        <p className="text-xs text-gray-600">Gorduras</p>
                        <Progress value={60} className="h-1 mt-2" />
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Refeições de Hoje */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-900">Refeições de Hoje</h2>
                    <Button size="sm" className="bg-gradient-to-r from-emerald-500 to-teal-600">
                      <Plus className="w-4 h-4 mr-1" />
                      Adicionar
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {todayMeals.map((meal, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div>
                          <h3 className="font-semibold text-gray-900">{meal.name}</h3>
                          <p className="text-sm text-gray-600">{meal.items.join(", ")}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-emerald-600">{meal.calories} kcal</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {/* Dieta */}
            {activeTab === "dieta" && (
              <div className="space-y-6">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Plano Alimentar</h2>
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl p-6 mb-6">
                    <h3 className="text-xl font-bold mb-2">Seu Plano Personalizado</h3>
                    <p className="opacity-90 mb-4">Baseado no seu objetivo: {userData.goal}</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm opacity-80">Calorias Diárias</p>
                        <p className="text-2xl font-bold">{userData.dailyCalories} kcal</p>
                      </div>
                      <div>
                        <p className="text-sm opacity-80">Refeições</p>
                        <p className="text-2xl font-bold">5 por dia</p>
                      </div>
                    </div>
                  </div>

                  <Tabs defaultValue="cafe" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="cafe">Café</TabsTrigger>
                      <TabsTrigger value="almoco">Almoço</TabsTrigger>
                      <TabsTrigger value="lanche">Lanche</TabsTrigger>
                      <TabsTrigger value="jantar">Jantar</TabsTrigger>
                    </TabsList>
                    <TabsContent value="cafe" className="space-y-3 mt-4">
                      {["Tapioca com queijo branco", "Café com leite desnatado", "Banana", "Ovo mexido"].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">{item}</span>
                          <span className="text-sm text-emerald-600 font-semibold">~95 kcal</span>
                        </div>
                      ))}
                    </TabsContent>
                    <TabsContent value="almoco" className="space-y-3 mt-4">
                      {["Arroz integral (3 colheres)", "Feijão preto (1 concha)", "Frango grelhado (150g)", "Salada verde", "Azeite (1 colher)"].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">{item}</span>
                          <span className="text-sm text-emerald-600 font-semibold">~130 kcal</span>
                        </div>
                      ))}
                    </TabsContent>
                    <TabsContent value="lanche" className="space-y-3 mt-4">
                      {["Iogurte natural", "Granola (2 colheres)", "Castanhas (5 unidades)"].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">{item}</span>
                          <span className="text-sm text-emerald-600 font-semibold">~75 kcal</span>
                        </div>
                      ))}
                    </TabsContent>
                    <TabsContent value="jantar" className="space-y-3 mt-4">
                      {["Sopa de legumes", "Pão integral", "Queijo cottage"].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-700">{item}</span>
                          <span className="text-sm text-emerald-600 font-semibold">~100 kcal</span>
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Banco de Alimentos Brasileiros</h3>
                  <Input placeholder="Buscar alimento (ex: tapioca, açaí, pão de queijo...)" className="mb-4" />
                  <div className="grid sm:grid-cols-2 gap-3">
                    {["Tapioca", "Açaí", "Pão de queijo", "Coxinha", "Brigadeiro", "Feijoada"].map((food, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:border-emerald-500 transition-colors cursor-pointer">
                        <span className="text-gray-700">{food}</span>
                        <Button size="sm" variant="ghost">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {/* Treinos */}
            {activeTab === "treinos" && (
              <div className="space-y-6">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Seus Treinos</h2>
                    <Button className="bg-gradient-to-r from-emerald-500 to-teal-600">
                      <Plus className="w-4 h-4 mr-1" />
                      Novo Treino
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {workouts.map((workout, index) => (
                      <Card key={index} className="p-5 hover:shadow-lg transition-all border-2 hover:border-emerald-200">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-bold text-gray-900">{workout.name}</h3>
                            <p className="text-sm text-gray-600">{workout.type}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">{workout.duration}</p>
                            <p className="text-lg font-bold text-orange-600">{workout.calories} kcal</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {workout.exercises.map((exercise, i) => (
                            <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm">
                              {exercise}
                            </span>
                          ))}
                        </div>
                        <Button className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600">
                          Iniciar Treino
                        </Button>
                      </Card>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Exercícios Populares</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {["Agachamento", "Flexão", "Prancha", "Burpee", "Polichinelo", "Abdominal"].map((exercise, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg hover:from-emerald-50 hover:to-teal-50 transition-all cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                            <Dumbbell className="w-5 h-5 text-emerald-600" />
                          </div>
                          <span className="font-medium text-gray-900">{exercise}</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {/* Progresso */}
            {activeTab === "progresso" && (
              <div className="space-y-6">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Seu Progresso</h2>
                  
                  <div className="grid sm:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
                      <p className="text-3xl font-bold text-emerald-600">-3kg</p>
                      <p className="text-sm text-gray-600 mt-1">Perdidos</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-pink-50 rounded-xl">
                      <p className="text-3xl font-bold text-orange-600">28 dias</p>
                      <p className="text-sm text-gray-600 mt-1">No app</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                      <p className="text-3xl font-bold text-blue-600">85%</p>
                      <p className="text-sm text-gray-600 mt-1">Meta atingida</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Evolução de Peso</h3>
                    <div className="space-y-3">
                      {progressData.map((data, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <span className="text-sm text-gray-600 w-16">{data.week}</span>
                          <div className="flex-1 bg-white rounded-full h-8 relative overflow-hidden">
                            <div 
                              className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-end pr-3"
                              style={{ width: `${(data.weight / 75) * 100}%` }}
                            >
                              <span className="text-white text-sm font-semibold">{data.weight}kg</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Medidas Corporais</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { label: "Cintura", value: "78 cm", change: "-3 cm" },
                      { label: "Quadril", value: "95 cm", change: "-2 cm" },
                      { label: "Peito", value: "92 cm", change: "+1 cm" },
                      { label: "Braço", value: "28 cm", change: "0 cm" }
                    ].map((measure, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-sm text-gray-600">{measure.label}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-2xl font-bold text-gray-900">{measure.value}</p>
                          <span className={`text-sm font-semibold ${measure.change.startsWith('-') ? 'text-emerald-600' : 'text-gray-400'}`}>
                            {measure.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {/* Comunidade */}
            {activeTab === "comunidade" && (
              <div className="space-y-6">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Comunidade</h2>
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl p-6 mb-6">
                    <h3 className="text-xl font-bold mb-2">Desafio da Semana 🏆</h3>
                    <p className="opacity-90 mb-3">Caminhe 50.000 passos esta semana</p>
                    <div className="bg-white/20 rounded-full h-3 mb-2">
                      <div className="bg-white rounded-full h-3 w-[65%]" />
                    </div>
                    <p className="text-sm opacity-90">32.500 / 50.000 passos</p>
                  </div>

                  <div className="space-y-4">
                    {communityPosts.map((post, index) => (
                      <Card key={index} className="p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-gray-900">{post.user}</h4>
                              <span className="text-xs text-gray-500">{post.time}</span>
                            </div>
                            <p className="text-gray-700 mb-2">{post.text}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <button className="flex items-center gap-1 hover:text-emerald-600">
                                ❤️ {post.likes}
                              </button>
                              <button className="hover:text-emerald-600">Comentar</button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  <Button className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600">
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Publicação
                  </Button>
                </Card>
              </div>
            )}

            {/* Conteúdo */}
            {activeTab === "conteudo" && (
              <div className="space-y-6">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Conteúdo Educacional</h2>
                  <Input placeholder="Buscar artigos..." className="mb-6" />

                  <div className="space-y-4">
                    {articles.map((article, index) => (
                      <Card key={index} className="p-5 hover:shadow-lg transition-all border-2 hover:border-emerald-200 cursor-pointer">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold mb-2">
                              {article.category}
                            </span>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{article.title}</h3>
                            <p className="text-sm text-gray-600">⏱️ {article.readTime} de leitura</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Receitas Saudáveis</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {["Tapioca Fit", "Smoothie Verde", "Omelete de Claras", "Salada Caesar Light"].map((recipe, i) => (
                      <div key={i} className="relative rounded-xl overflow-hidden h-32 bg-gradient-to-br from-emerald-400 to-teal-500 cursor-pointer hover:scale-105 transition-transform">
                        <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                          <h4 className="text-white font-bold">{recipe}</h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
