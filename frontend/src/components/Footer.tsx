import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Coluna 1 - Logo e descrição */}
          <div>
            <div className="text-xl font-bold text-white mb-2">
              Conexão Sênior
            </div>
            <div className="text-sm text-gray-300 mb-4">
              Tecnologia com Calma
            </div>
            <p className="text-base text-gray-300 leading-relaxed">
              Conectando a terceira idade ao mundo digital com paciência, 
              cuidado e muito carinho.
            </p>
          </div>

          {/* Coluna 2 - Links rápidos */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Links Rápidos
            </h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/sobre" 
                  className="text-base text-gray-300 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white rounded px-1"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link 
                  href="/cursos" 
                  className="text-base text-gray-300 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white rounded px-1"
                >
                  Cursos e Atividades
                </Link>
              </li>
              <li>
                <Link 
                  href="/parceiros" 
                  className="text-base text-gray-300 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white rounded px-1"
                >
                  Para Parceiros
                </Link>
              </li>
              <li>
                <Link 
                  href="/login" 
                  className="text-base text-gray-300 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white rounded px-1"
                >
                  Entrar
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3 - Contato */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contato
            </h3>
            <div className="space-y-3">
              <p className="text-base text-gray-300">
                📧 contato@conexaosenior.com.br
              </p>
              <p className="text-base text-gray-300">
                📞 (11) 9999-9999
              </p>
              <p className="text-base text-gray-300">
                🕒 Segunda à Sexta<br />
                9h às 17h
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700">
          <p className="text-base text-gray-400 text-center">
            © 2024 Conexão Sênior. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
