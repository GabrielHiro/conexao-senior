import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main id="main-content">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16 px-4">
          <div className="mx-auto max-w-7xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              O mundo acelera.<br />
              <span className="text-primary-600">E quem fica para trás?</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-3xl mx-auto">
              <strong className="text-primary-700">Tecnologia com Calma</strong>
            </p>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              A Conexão Sênior é a ponte entre você e o mundo digital. 
              Aprenda no seu ritmo, com paciência e carinho.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/cursos" className="btn-primary">
                Ver Nossos Cursos
              </Link>
              <Link href="/sobre" className="btn-secondary">
                Conheça Nossa História
              </Link>
            </div>
          </div>
        </section>

        {/* Seção do Problema */}
        <section className="py-16 px-4 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  A Barreira da Exclusão Digital
                </h2>
                <div className="space-y-6 text-lg text-gray-700">
                  <p className="leading-relaxed">
                    <strong className="text-primary-600">47,8%</strong> das pessoas com 60+ anos 
                    não usam a internet porque não sabem como usar a tecnologia.
                  </p>
                  <p className="leading-relaxed">
                    Enquanto o mundo se torna cada vez mais digital, milhões de brasileiros 
                    ficam para trás, perdendo oportunidades de:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Conversar com filhos e netos</li>
                    <li>Acessar serviços bancários</li>
                    <li>Fazer compras online</li>
                    <li>Acessar serviços de saúde</li>
                    <li>Se manter informado</li>
                  </ul>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=500&h=400&fit=crop"
                  alt="Pessoa idosa olhando com dificuldade para uma tela de computador"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Seção da Solução */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 relative">
                <Image
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500&h=400&fit=crop"
                  alt="Idosos felizes aprendendo tecnologia com mentor jovem"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Nossa Solução:<br />
                  <span className="text-primary-600">Conexão Sênior</span>
                </h2>
                <div className="space-y-6 text-lg text-gray-700">
                  <p className="leading-relaxed">
                    Conectamos você a <strong>mentores especializados</strong> que entendem 
                    suas dificuldades e ensinam com paciência e humanização.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">👥</div>
                      <div>
                        <h3 className="font-semibold text-primary-700 mb-1">Mentores Preparados</h3>
                        <p>Jovens treinados especificamente para ensinar tecnologia para idosos</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">⏰</div>
                      <div>
                        <h3 className="font-semibold text-primary-700 mb-1">No Seu Ritmo</h3>
                        <p>Aprenda devagar, com repetições e muito carinho</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">🎯</div>
                      <div>
                        <h3 className="font-semibold text-primary-700 mb-1">Conteúdo Prático</h3>
                        <p>Foco no que realmente importa para o seu dia a dia</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Preview dos Cursos */}
        <section className="py-16 px-4 bg-white">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Cursos Mais Populares
            </h2>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              Aprenda as tecnologias que realmente fazem diferença no seu dia a dia
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Curso 1 */}
              <div className="card text-left">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=250&fit=crop"
                  alt="Pessoas se comunicando pelo WhatsApp"
                  width={400}
                  height={250}
                  className="rounded-lg mb-4 w-full"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  WhatsApp e Videochamadas
                </h3>
                <p className="text-base text-gray-600 mb-4">
                  Conecte-se com família e amigos através de mensagens e chamadas de vídeo.
                </p>
                <div className="text-sm text-primary-600 font-semibold">
                  ⏱️ 4 semanas • 👤 Iniciante
                </div>
              </div>

              {/* Curso 2 */}
              <div className="card text-left">
                <Image
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop"
                  alt="Aplicativos de delivery e transporte"
                  width={400}
                  height={250}
                  className="rounded-lg mb-4 w-full"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Apps do Dia a Dia
                </h3>
                <p className="text-base text-gray-600 mb-4">
                  Peça comida, transporte e faça compras usando aplicativos com segurança.
                </p>
                <div className="text-sm text-primary-600 font-semibold">
                  ⏱️ 6 semanas • 👤 Intermediário
                </div>
              </div>

              {/* Curso 3 */}
              <div className="card text-left">
                <Image
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop"
                  alt="Segurança digital e proteção online"
                  width={400}
                  height={250}
                  className="rounded-lg mb-4 w-full"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Segurança Digital
                </h3>
                <p className="text-base text-gray-600 mb-4">
                  Proteja-se de golpes e navegue na internet com total confiança.
                </p>
                <div className="text-sm text-primary-600 font-semibold">
                  ⏱️ 3 semanas • 👤 Iniciante
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <Link href="/cursos" className="btn-primary">
                Ver Todos os Cursos
              </Link>
            </div>
          </div>
        </section>

        {/* Call-to-Action Final */}
        <section className="py-16 px-4 bg-primary-600 text-white">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para Começar sua Jornada Digital?
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Junte-se a milhares de pessoas que já descobriram como a tecnologia 
              pode melhorar suas vidas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-white">
                Começar Agora
              </Link>
              <Link href="/parceiros" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-white">
                Sou uma Instituição
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
