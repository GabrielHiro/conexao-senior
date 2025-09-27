'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'

export default function ParceirosPage() {
  const [formData, setFormData] = useState({
    nomeInstituicao: '',
    email: '',
    telefone: '',
    mensagem: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'
      const response = await fetch(`${apiUrl}/api/contato`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome_instituicao: formData.nomeInstituicao,
          email: formData.email,
          telefone: formData.telefone,
          mensagem: formData.mensagem
        })
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          nomeInstituicao: '',
          email: '',
          telefone: '',
          mensagem: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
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
              Para Parceiros e Instituições
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Traga a inclusão digital para seus cidadãos, clientes ou funcionários. 
              Uma solução completa para organizações que se importam.
            </p>
          </div>
        </section>

        {/* Modelo de Negócio */}
        <section className="py-16 px-4 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Modelo B2B/B2G
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Oferecemos nossa plataforma como um benefício para seus beneficiários, 
                sem custo direto para os usuários finais.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Para Governos */}
              <div className="card text-center">
                <div className="text-4xl mb-4">🏛️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Prefeituras e Governos
                </h3>
                <p className="text-base text-gray-600 mb-6">
                  Ofereça inclusão digital como política pública. Reduza a exclusão 
                  digital e aproxime seus cidadãos dos serviços públicos digitais.
                </p>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li>✓ Capacitação para Gov.br</li>
                  <li>✓ Acesso a serviços municipais</li>
                  <li>✓ Relatórios de impacto social</li>
                  <li>✓ Suporte técnico completo</li>
                </ul>
              </div>

              {/* Para Bancos */}
              <div className="card text-center">
                <div className="text-4xl mb-4">🏦</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Bancos e Financeiras
                </h3>
                <p className="text-base text-gray-600 mb-6">
                  Capacite seus clientes seniores para usar PIX, aplicativos bancários 
                  e reduzir filas em agências físicas.
                </p>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li>✓ Treinamento em PIX</li>
                  <li>✓ Uso de aplicativos bancários</li>
                  <li>✓ Segurança digital financeira</li>
                  <li>✓ Redução de custos operacionais</li>
                </ul>
              </div>

              {/* Para Empresas */}
              <div className="card text-center">
                <div className="text-4xl mb-4">🏢</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Empresas e Organizações
                </h3>
                <p className="text-base text-gray-600 mb-6">
                  Ofereça como benefício para funcionários e familiares. Responsabilidade 
                  social com impacto real na vida das pessoas.
                </p>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li>✓ Benefício diferenciado</li>
                  <li>✓ Responsabilidade social</li>
                  <li>✓ Engajamento de funcionários</li>
                  <li>✓ Certificações ESG</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Benefícios para Parceiros */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Por que Escolher a Conexão Sênior?
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">📊</div>
                    <div>
                      <h3 className="font-semibold text-primary-700 mb-2">Resultados Mensuráveis</h3>
                      <p className="text-gray-600">Acompanhe o progresso com relatórios detalhados de uso e satisfação.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">🎯</div>
                    <div>
                      <h3 className="font-semibold text-primary-700 mb-2">Foco no Público 60+</h3>
                      <p className="text-gray-600">Metodologia desenvolvida especificamente para o público sênior.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">🤝</div>
                    <div>
                      <h3 className="font-semibold text-primary-700 mb-2">Suporte Completo</h3>
                      <p className="text-gray-600">Implementação, treinamento e suporte contínuo inclusos.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">💡</div>
                    <div>
                      <h3 className="font-semibold text-primary-700 mb-2">Inovação Social</h3>
                      <p className="text-gray-600">Seja pioneiro em inclusão digital para a terceira idade.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop"
                  alt="Equipe trabalhando em inclusão digital"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Casos de Sucesso (Mockados) */}
        <section className="py-16 px-4 bg-white">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Casos de Sucesso
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-primary-50 rounded-lg p-8">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">🏛️</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Prefeitura de Vila Nova</h3>
                    <p className="text-sm text-gray-600">População: 50.000 habitantes</p>
                  </div>
                </div>
                <blockquote className="text-base text-gray-700 leading-relaxed italic mb-4">
                  "Em 6 meses, reduzimos em 40% as filas para serviços que podem ser 
                  feitos online. Nossos cidadãos seniores agora acessam seus benefícios 
                  com autonomia."
                </blockquote>
                <div className="text-sm font-semibold text-primary-600">
                  — Maria Santos, Secretária de Assistência Social
                </div>
              </div>
              
              <div className="bg-primary-50 rounded-lg p-8">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">🏦</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Banco Regional Sul</h3>
                    <p className="text-sm text-gray-600">Cliente corporativo</p>
                  </div>
                </div>
                <blockquote className="text-base text-gray-700 leading-relaxed italic mb-4">
                  "Nossos clientes acima de 60 anos agora usam PIX e aplicativo bancário 
                  com confiança. As reclamações por dificuldades digitais caíram 60%."
                </blockquote>
                <div className="text-sm font-semibold text-primary-600">
                  — João Oliveira, Gerente de Relacionamento
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Formulário de Contato */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Vamos Conversar?
              </h2>
              <p className="text-lg text-gray-600">
                Preencha o formulário abaixo e entraremos em contato para apresentar 
                nossa solução completa.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-semibold">
                    ✅ Mensagem enviada com sucesso! Entraremos em contato em breve.
                  </p>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 font-semibold">
                    ❌ Erro ao enviar mensagem. Tente novamente ou entre em contato diretamente.
                  </p>
                </div>
              )}
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="nomeInstituicao" className="form-label">
                    Nome da Instituição *
                  </label>
                  <input
                    type="text"
                    id="nomeInstituicao"
                    name="nomeInstituicao"
                    value={formData.nomeInstituicao}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Ex: Prefeitura de São Paulo"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="form-label">
                    E-mail Corporativo *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="contato@instituicao.com.br"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="telefone" className="form-label">
                  Telefone *
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="(11) 9999-9999"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="mensagem" className="form-label">
                  Mensagem *
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="form-input resize-none"
                  placeholder="Conte-nos sobre sua instituição, quantas pessoas gostariam de atender e qual o objetivo com a inclusão digital..."
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
            </form>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
