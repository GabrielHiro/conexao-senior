'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    senha: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simula um pequeno delay para parecer mais realista
    setTimeout(() => {
      // BYPASS DE AUTENTICAÇÃO - redireciona direto para o painel
      router.push('/painel')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main id="main-content" className="flex items-center justify-center py-16 px-4">
        <div className="max-w-md w-full">
          {/* Logo e Título */}
          <div className="text-center mb-8">
            <div className="text-3xl font-bold text-primary-600 mb-2">
              Conexão Sênior
            </div>
            <div className="text-sm text-gray-600 mb-6">
              Tecnologia com Calma
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Bem-vindo de volta!
            </h1>
            <p className="text-base text-gray-600">
              Entre na sua conta para continuar aprendendo
            </p>
          </div>

          {/* Formulário de Login */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="form-label">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="seuemail@exemplo.com"
                />
              </div>

              <div>
                <label htmlFor="senha" className="form-label">
                  Senha
                </label>
                <input
                  type="password"
                  id="senha"
                  name="senha"
                  value={formData.senha}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="Sua senha"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="lembrar"
                    name="lembrar"
                    type="checkbox"
                    className="h-5 w-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="lembrar" className="ml-3 text-base text-gray-700">
                    Lembrar de mim
                  </label>
                </div>
                <div>
                  <a href="#" className="text-base font-semibold text-primary-600 hover:text-primary-500">
                    Esqueceu a senha?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>

            {/* Informação sobre o bypass (apenas para desenvolvimento) */}
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start">
                <div className="text-xl mr-3">ℹ️</div>
                <div>
                  <h3 className="text-sm font-semibold text-yellow-800 mb-1">
                    Modo de Demonstração
                  </h3>
                  <p className="text-sm text-yellow-700">
                    Este é um protótipo. Qualquer email e senha te levarão ao painel do aluno. 
                    A autenticação real será implementada posteriormente.
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-base">
                <span className="px-4 bg-white text-gray-500">Ainda não tem conta?</span>
              </div>
            </div>

            {/* Link para cadastro */}
            <div className="mt-6 text-center">
              <p className="text-base text-gray-600 mb-4">
                Entre em contato conosco para criar sua conta
              </p>
              <Link
                href="/parceiros"
                className="w-full border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-semibold py-3 px-6 rounded-lg text-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-primary-300 block text-center"
              >
                Falar com Nossa Equipe
              </Link>
            </div>
          </div>

          {/* Links de ajuda */}
          <div className="mt-8 text-center">
            <p className="text-base text-gray-600 mb-4">
              Precisa de ajuda?
            </p>
            <div className="space-y-2">
              <div>
                <a href="tel:+5511999999999" className="text-primary-600 hover:text-primary-500 font-semibold">
                  📞 (11) 9999-9999
                </a>
              </div>
              <div>
                <a href="mailto:ajuda@conexaosenior.com.br" className="text-primary-600 hover:text-primary-500 font-semibold">
                  ✉️ ajuda@conexaosenior.com.br
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
