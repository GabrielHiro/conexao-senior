import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main id="main-content">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16 px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Nossa Missão
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Conectar a terceira idade ao mundo digital com paciência, cuidado e muito carinho
            </p>
          </div>
        </section>

        {/* Nossa História */}
        <section className="py-16 px-4 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Nossa História
                </h2>
                <div className="space-y-6 text-lg text-gray-700">
                  <p className="leading-relaxed">
                    A <strong className="text-primary-600">Conexão Sênior</strong> nasceu de 
                    uma observação simples, mas profunda: enquanto o mundo se digitaliza cada 
                    vez mais rápido, nossa população idosa fica cada vez mais para trás.
                  </p>
                  <p className="leading-relaxed">
                    Vimos avós que não conseguiam ver fotos dos netos, aposentados que não 
                    sabiam como acessar seus benefícios online, e pessoas experientes que 
                    se sentiam excluídas de um mundo que deveria incluir todos.
                  </p>
                  <p className="leading-relaxed">
                    Por isso, criamos uma plataforma que não apenas ensina tecnologia, 
                    mas ensina com <strong className="text-primary-600">humanização</strong>, 
                    respeitando o ritmo e as necessidades de cada pessoa.
                  </p>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=500&h=400&fit=crop"
                  alt="Avós aprendendo tecnologia com netos"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Nossos Valores */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Nossos Valores
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Valor 1 - Paciência */}
              <div className="card text-center">
                <div className="text-4xl mb-4">⏰</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Paciência
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Acreditamos que não existe pressa quando se trata de aprender. 
                  Cada pessoa tem seu tempo, e respeitamos isso completamente.
                </p>
              </div>

              {/* Valor 2 - Humanização */}
              <div className="card text-center">
                <div className="text-4xl mb-4">❤️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Humanização
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Tecnologia não é apenas sobre cliques e toques. É sobre conectar 
                  pessoas e melhorar vidas de forma significativa.
                </p>
              </div>

              {/* Valor 3 - Acessibilidade */}
              <div className="card text-center">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Acessibilidade
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Todos merecem acesso à tecnologia. Criamos um ambiente inclusivo 
                  onde ninguém se sente excluído ou envergonhado.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Nossa Metodologia */}
        <section className="py-16 px-4 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 relative">
                <Image
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500&h=400&fit=crop"
                  alt="Mentor ensinando idosa a usar tablet"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Nossa Metodologia:<br />
                  <span className="text-primary-600">"Tecnologia com Calma"</span>
                </h2>
                <div className="space-y-6 text-lg text-gray-700">
                  <p className="leading-relaxed">
                    Desenvolvemos uma metodologia única que combina:
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">🎯</div>
                      <div>
                        <h3 className="font-semibold text-primary-700 mb-1">Foco no Prático</h3>
                        <p>Ensinamos apenas o que realmente vai fazer diferença no dia a dia</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">🔄</div>
                      <div>
                        <h3 className="font-semibold text-primary-700 mb-1">Repetição Carinhosa</h3>
                        <p>Repetimos quantas vezes for necessário, sempre com carinho</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">📚</div>
                      <div>
                        <h3 className="font-semibold text-primary-700 mb-1">Material Adaptado</h3>
                        <p>Textos grandes, imagens claras e linguagem simples</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">👨‍🏫</div>
                      <div>
                        <h3 className="font-semibold text-primary-700 mb-1">Mentores Especializados</h3>
                        <p>Jovens treinados especificamente para ensinar idosos</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="py-16 px-4 bg-primary-50">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              O que Nossos Alunos Dizem
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Depoimento 1 */}
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <div className="flex items-center mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face"
                    alt="Foto de Maria Santos"
                    width={80}
                    height={80}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">Maria Santos</h3>
                    <p className="text-sm text-gray-600">72 anos, Aposentada</p>
                  </div>
                </div>
                <blockquote className="text-base text-gray-700 leading-relaxed italic">
                  "Finalmente consegui falar com meus netos pelo WhatsApp! A professora 
                  teve tanta paciência comigo. Agora recebo fotos e vídeos todos os dias!"
                </blockquote>
              </div>

              {/* Depoimento 2 */}
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <div className="flex items-center mb-4">
                  <Image
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
                    alt="Foto de João Silva"
                    width={80}
                    height={80}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">João Silva</h3>
                    <p className="text-sm text-gray-600">68 anos, Comerciante</p>
                  </div>
                </div>
                <blockquote className="text-base text-gray-700 leading-relaxed italic">
                  "Agora consigo pedir comida pelo aplicativo e chamar Uber sozinho! 
                  Me sinto muito mais independente. Obrigado, Conexão Sênior!"
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Call-to-Action */}
        <section className="py-16 px-4 bg-primary-600 text-white">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Quer Fazer Parte da Nossa História?
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Junte-se a milhares de pessoas que já descobriram como a tecnologia 
              pode melhorar suas vidas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/login" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-white">
                Começar Agora
              </a>
              <a href="/cursos" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-white">
                Ver Nossos Cursos
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
