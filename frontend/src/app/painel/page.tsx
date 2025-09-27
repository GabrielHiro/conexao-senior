import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function PainelPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main id="main-content">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16 px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meu Painel de Aprendizagem
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Bem-vindo ao seu espaço de aprendizagem personalizado!
            </p>
          </div>
        </section>

        {/* Conteúdo Principal */}
        <section className="py-16 px-4">
          <div className="mx-auto max-w-4xl">
            
            {/* Placeholder Content */}
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <div className="text-6xl mb-6">🚧</div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Em Breve: Sua Jornada de Aprendizagem
              </h2>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
                Em breve, seus cursos, agendamentos e progresso de aprendizagem estarão aqui. 
                Este painel será seu ponto central para acompanhar toda sua evolução no mundo digital.
              </p>

              {/* Preview do que virá */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="p-6 bg-gray-50 rounded-lg">
                  <div className="text-3xl mb-3">📚</div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">Meus Cursos</h3>
                  <p className="text-base text-gray-600">
                    Acompanhe seu progresso em cada curso e acesse seus materiais
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-lg">
                  <div className="text-3xl mb-3">📅</div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">Agendamentos</h3>
                  <p className="text-base text-gray-600">
                    Veja suas próximas aulas e sessões de mentoria agendadas
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-lg">
                  <div className="text-3xl mb-3">👨‍🏫</div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">Meu Mentor</h3>
                  <p className="text-base text-gray-600">
                    Converse diretamente com seu mentor e tire suas dúvidas
                  </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-lg">
                  <div className="text-3xl mb-3">📈</div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">Progresso</h3>
                  <p className="text-base text-gray-600">
                    Visualize suas conquistas e certificados obtidos
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Enquanto isso, explore nossas outras páginas:
                </h3>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/cursos" className="btn-primary">
                    Ver Todos os Cursos
                  </Link>
                  <Link href="/sobre" className="btn-secondary">
                    Conhecer Nossa História
                  </Link>
                </div>
              </div>
            </div>

            {/* Informação de Desenvolvimento */}
            <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start">
                <div className="text-2xl mr-4">💻</div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">
                    Sobre este Protótipo
                  </h3>
                  <p className="text-base text-blue-700 leading-relaxed">
                    Esta é a primeira versão (MVP) da Conexão Sênior. O painel do aluno 
                    será completamente desenvolvido nas próximas fases, incluindo sistema 
                    de cursos interativos, chat com mentores, agendamento de aulas e 
                    acompanhamento de progresso personalizado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
