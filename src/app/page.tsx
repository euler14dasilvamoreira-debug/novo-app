"use client";

import { useState } from "react";
import { Check, Heart, TrendingDown, Dumbbell, Users, BookOpen, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default function LandingPage() {
  const [showCheckout, setShowCheckout] = useState(false);

  const features = [
    {
      icon: Heart,
      title: "Perfil Personalizado",
      description: "Configure seus dados e objetivos para um plano sob medida"
    },
    {
      icon: TrendingDown,
      title: "Contador de Calorias",
      description: "Registre suas refeições com banco de alimentos brasileiros"
    },
    {
      icon: Dumbbell,
      title: "Planos de Treino",
      description: "Exercícios personalizados com vídeos demonstrativos"
    },
    {
      icon: Users,
      title: "Comunidade Ativa",
      description: "Compartilhe experiências e participe de desafios"
    },
    {
      icon: BookOpen,
      title: "Conteúdo Educacional",
      description: "Artigos sobre nutrição e bem-estar adaptados ao Brasil"
    },
    {
      icon: Star,
      title: "Acompanhamento",
      description: "Gráficos de progresso e relatórios detalhados"
    }
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      location: "São Paulo, SP",
      text: "Perdi 12kg em 3 meses! O app é super fácil de usar e as receitas são deliciosas.",
      rating: 5
    },
    {
      name: "João Santos",
      location: "Rio de Janeiro, RJ",
      text: "Finalmente consegui ganhar massa muscular. Os treinos são perfeitos!",
      rating: 5
    },
    {
      name: "Ana Costa",
      location: "Belo Horizonte, MG",
      text: "A comunidade é incrível! Sempre tem alguém pra motivar e dar dicas.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              VidaSaudável
            </span>
          </div>
          <Link href="/login">
            <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white">
              Entrar / Cadastrar
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
              🇧🇷 Feito para brasileiros
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Transforme sua vida com{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                saúde e bem-estar
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              O aplicativo completo de emagrecimento e saúde com planos alimentares, 
              treinos personalizados e comunidade brasileira. Tudo por apenas R$ 30,00!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/login">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-lg px-8"
                >
                  Começar Agora
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50"
              >
                Ver Demonstração
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 border-2 border-white" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">+5.000 usuários satisfeitos</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-6 md:p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">Seu Progresso</h3>
                  <span className="text-emerald-600 font-semibold">-8kg</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Meta de calorias</span>
                    <span className="font-semibold">1.450 / 1.800 kcal</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-[80%] bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-4">
                  <div className="text-center p-3 bg-emerald-50 rounded-xl">
                    <p className="text-2xl font-bold text-emerald-600">65g</p>
                    <p className="text-xs text-gray-600">Proteína</p>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-xl">
                    <p className="text-2xl font-bold text-orange-600">180g</p>
                    <p className="text-xs text-gray-600">Carbos</p>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-xl">
                    <p className="text-2xl font-bold text-blue-600">45g</p>
                    <p className="text-xs text-gray-600">Gordura</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full blur-3xl opacity-50" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full blur-3xl opacity-50" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Tudo que você precisa em um só lugar
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Funcionalidades completas para você alcançar seus objetivos de saúde
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-emerald-200">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Investimento único de R$ 30,00
              </h2>
              <p className="text-lg text-gray-600">
                Acesso vitalício a todas as funcionalidades
              </p>
            </div>
            <Card className="p-8 md:p-12 shadow-2xl border-2 border-emerald-200">
              <div className="text-center mb-8">
                <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-4">
                  🎉 Oferta de Lançamento
                </div>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-3xl text-gray-400 line-through">R$ 97,00</span>
                  <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    R$ 30,00
                  </span>
                </div>
                <p className="text-gray-600">Pagamento único • Acesso vitalício</p>
              </div>
              
              <div className="space-y-4 mb-8">
                {[
                  "Perfil personalizado com seus objetivos",
                  "Contador de calorias com alimentos brasileiros",
                  "Planos de treino personalizados",
                  "Banco de receitas saudáveis",
                  "Acompanhamento de progresso com gráficos",
                  "Acesso à comunidade exclusiva",
                  "Conteúdo educacional sobre nutrição",
                  "Suporte via WhatsApp",
                  "Atualizações gratuitas para sempre"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/login">
                <Button 
                  size="lg"
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-lg py-6"
                >
                  Garantir Meu Acesso Agora
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>

              <p className="text-center text-sm text-gray-500 mt-4">
                🔒 Pagamento 100% seguro • Garantia de 7 dias
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              O que nossos usuários dizem
            </h2>
            <p className="text-lg text-gray-600">
              Milhares de brasileiros já transformaram suas vidas
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para transformar sua vida?
          </h2>
          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de brasileiros que já estão alcançando seus objetivos
          </p>
          <Link href="/login">
            <Button 
              size="lg"
              className="bg-white text-emerald-600 hover:bg-emerald-50 text-lg px-8 py-6"
            >
              Começar Minha Transformação
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">VidaSaudável</span>
              </div>
              <p className="text-sm">
                Transformando vidas através da saúde e bem-estar.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Produto</h4>
              <ul className="space-y-2 text-sm">
                <li>Funcionalidades</li>
                <li>Preços</li>
                <li>Depoimentos</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm">
                <li>Central de Ajuda</li>
                <li>Contato</li>
                <li>WhatsApp</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>Termos de Uso</li>
                <li>Privacidade</li>
                <li>Cookies</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 VidaSaudável. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
