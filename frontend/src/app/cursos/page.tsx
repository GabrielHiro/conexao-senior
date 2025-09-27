'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'

interface Curso {
  id: number
  titulo: string
  descricao: string
  imagem: string
  duracao: string
  nivel: string
}

export default function CursosPage() {
  const [cursos, setCursos] = useState<Curso[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCursos()
  }, [])

  const fetchCursos = async () => {
    try {
      // Em desenvolvimento local, a API estará em localhost:8080
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'
      const response = await fetch(`${apiUrl}/api/cursos`)
      const data = await response.json()
      
      if (data.success) {
        setCursos(data.data)
      }
    } catch (error) {
      console.error('Erro ao buscar cursos:', error)
      // Fallback com dados mockados caso a API não esteja disponível
      setCursos([
        {
          id: 1,
          titulo: "Conectando Gerações: WhatsApp e Videochamadas",
          descricao: "Aprenda a enviar mensagens, fotos e fazer chamadas de vídeo para estar sempre perto de seus filhos e netos.",
          imagem: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop",
          duracao: "4 semanas",
          nivel: "Iniciante"
        },
        {
          id: 2,
          titulo: "Sua Rotina na Ponta dos Dedos: Apps do Dia a Dia",
          descricao: "Descubra como pedir um transporte, fazer compras no mercado ou pedir sua comida favorita usando aplicativos.",
          imagem: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
          duracao: "6 semanas",
          nivel: "Intermediário"
        },
        {
          id: 3,
          titulo: "Segurança em Primeiro Lugar: Navegue sem Medo",
          descricao: "Entenda como criar senhas seguras, identificar notícias falsas e evitar golpes online para usar a internet com confiança.",
          imagem: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
          duracao: "3 semanas",
          nivel: "Iniciante"
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main id="main-content">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16 px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cursos e Atividades
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Aprenda as tecnologias que realmente fazem diferença no seu dia a dia, 
              no seu ritmo e com todo o apoio que você precisa.
            </p>
          </div>
        </section>

        {/* Filtros (Placeholder para futuras funcionalidades) */}
        <section className="py-8 px-4 bg-white border-b">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold focus:outline-none focus:ring-4 focus:ring-primary-300">
                Todos os Cursos
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors focus:outline-none focus:ring-4 focus:ring-gray-300">
                Iniciante
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors focus:outline-none focus:ring-4 focus:ring-gray-300">
                Intermediário
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors focus:outline-none focus:ring-4 focus:ring-gray-300">
                Comunicação
              </button>
              <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors focus:outline-none focus:ring-4 focus:ring-gray-300">
                Segurança
              </button>
            </div>
          </div>
        </section>

        {/* Lista de Cursos */}
        <section className="py-16 px-4">
          <div className="mx-auto max-w-6xl">
            {loading ? (
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                <p className="mt-4 text-lg text-gray-600">Carregando cursos...</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cursos.map((curso) => (
                  <div key={curso.id} className="card group hover:scale-105 transition-transform duration-200">
                    <div className="relative overflow-hidden rounded-lg mb-6">
                      <Image
                        src={curso.imagem}
                        alt={curso.titulo}
                        width={400}
                        height={250}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full text-sm font-semibold text-primary-600">
                        {curso.nivel}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 leading-tight">
                      {curso.titulo}
                    </h3>
                    
                    <p className="text-base text-gray-600 mb-6 leading-relaxed">
                      {curso.descricao}
                    </p>
                    
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2 text-sm text-primary-600 font-semibold">
                        <span>⏱️</span>
                        <span>{curso.duracao}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-primary-600 font-semibold">
                        <span>👤</span>
                        <span>{curso.nivel}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <Link 
                        href="/login"
                        className="w-full btn-primary text-center block"
                      >
                        Começar Agora
                      </Link>
                      <button className="w-full border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold py-3 px-6 rounded-lg text-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-primary-300">
                        Mais Informações
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Seção de Benefícios */}
        <section className="py-16 px-4 bg-primary-50">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Por que Escolher Nossos Cursos?
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">👨‍🏫</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Mentores Especializados
                </h3>
                <p className="text-base text-gray-600">
                  Professores treinados especificamente para ensinar tecnologia a idosos
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-4">⏰</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Seu Ritmo
                </h3>
                <p className="text-base text-gray-600">
                  Aprenda no tempo que for confortável para você, sem pressão
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Conteúdo Prático
                </h3>
                <p className="text-base text-gray-600">
                  Foco em aplicações reais que você usará no seu dia a dia
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Suporte Contínuo
                </h3>
                <p className="text-base text-gray-600">
                  Tire suas dúvidas sempre que precisar, mesmo após o curso
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call-to-Action */}
        <section className="py-16 px-4 bg-primary-600 text-white">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para Começar sua Jornada Digital?
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Não deixe a tecnologia passar por você. Comece hoje mesmo!
            </p>
            <Link href="/login" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-white">
              Começar Agora
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
