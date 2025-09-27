package main

import (
	"net/http"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

// Estruturas de dados
type Mentor struct {
	ID            int    `json:"id"`
	Nome          string `json:"nome"`
	Idade         int    `json:"idade"`
	Especialidade string `json:"especialidade"`
	Foto          string `json:"foto"`
	Disponivel    bool   `json:"disponivel"`
}

type Trilha struct {
	ID          int    `json:"id"`
	Nome        string `json:"nome"`
	Descricao   string `json:"descricao"`
	Duracao     string `json:"duracao"`
	Dificuldade string `json:"dificuldade"`
	Icone       string `json:"icone"`
}

type Curso struct {
	ID        int    `json:"id"`
	Titulo    string `json:"titulo"`
	Descricao string `json:"descricao"`
	Imagem    string `json:"imagem"`
	Duracao   string `json:"duracao"`
	Nivel     string `json:"nivel"`
}

type ContatoParceiro struct {
	NomeInstituicao string `json:"nome_instituicao" binding:"required"`
	Email           string `json:"email" binding:"required,email"`
	Telefone        string `json:"telefone" binding:"required"`
	Mensagem        string `json:"mensagem" binding:"required"`
}

// Dados mockados
var mentoresMock = []Mentor{
	{
		ID:            1,
		Nome:          "Maria Silva",
		Idade:         32,
		Especialidade: "WhatsApp e Redes Sociais",
		Foto:          "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
		Disponivel:    true,
	},
	{
		ID:            2,
		Nome:          "João Santos",
		Idade:         28,
		Especialidade: "Aplicativos do Dia a Dia",
		Foto:          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
		Disponivel:    true,
	},
	{
		ID:            3,
		Nome:          "Ana Costa",
		Idade:         35,
		Especialidade: "Segurança Digital",
		Foto:          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
		Disponivel:    false,
	},
}

var trilhasMock = []Trilha{
	{
		ID:          1,
		Nome:        "PIX - Pagamentos Digitais",
		Descricao:   "Aprenda a usar o PIX para transferências instantâneas e pagamentos seguros",
		Duracao:     "2 horas",
		Dificuldade: "Iniciante",
		Icone:       "💰",
	},
	{
		ID:          2,
		Nome:        "WhatsApp Essencial",
		Descricao:   "Domine o WhatsApp para se comunicar com família e amigos",
		Duracao:     "3 horas",
		Dificuldade: "Iniciante",
		Icone:       "💬",
	},
	{
		ID:          3,
		Nome:        "Apps de Transporte",
		Descricao:   "Use aplicativos como Uber e 99 com segurança e facilidade",
		Duracao:     "1.5 horas",
		Dificuldade: "Intermediário",
		Icone:       "🚗",
	},
}

var cursosMock = []Curso{
	{
		ID:        1,
		Titulo:    "Conectando Gerações: WhatsApp e Videochamadas",
		Descricao: "Aprenda a enviar mensagens, fotos e fazer chamadas de vídeo para estar sempre perto de seus filhos e netos.",
		Imagem:    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop",
		Duracao:   "4 semanas",
		Nivel:     "Iniciante",
	},
	{
		ID:        2,
		Titulo:    "Sua Rotina na Ponta dos Dedos: Apps do Dia a Dia",
		Descricao: "Descubra como pedir um transporte, fazer compras no mercado ou pedir sua comida favorita usando aplicativos.",
		Imagem:    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
		Duracao:   "6 semanas",
		Nivel:     "Intermediário",
	},
	{
		ID:        3,
		Titulo:    "Segurança em Primeiro Lugar: Navegue sem Medo",
		Descricao: "Entenda como criar senhas seguras, identificar notícias falsas e evitar golpes online para usar a internet com confiança.",
		Imagem:    "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
		Duracao:   "3 semanas",
		Nivel:     "Iniciante",
	},
}

func main() {
	r := gin.Default()

	// Configuração CORS para permitir requisições do frontend
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	// Rota de health check
	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "Conexão Sênior API - Funcionando!",
			"version": "1.0.0",
		})
	})

	// Grupo de rotas da API
	api := r.Group("/api")
	{
		// GET /api/mentores - Lista de mentores
		api.GET("/mentores", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"success": true,
				"data":    mentoresMock,
			})
		})

		// GET /api/trilhas - Lista de trilhas de aprendizado
		api.GET("/trilhas", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"success": true,
				"data":    trilhasMock,
			})
		})

		// GET /api/cursos - Lista de cursos
		api.GET("/cursos", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"success": true,
				"data":    cursosMock,
			})
		})

		// POST /api/contato - Recebe dados do formulário de contato de parceiros
		api.POST("/contato", func(c *gin.Context) {
			var contato ContatoParceiro

			if err := c.ShouldBindJSON(&contato); err != nil {
				c.JSON(http.StatusBadRequest, gin.H{
					"success": false,
					"message": "Dados inválidos",
					"error":   err.Error(),
				})
				return
			}

			// Simula o processamento do contato (aqui seria salvo no banco/enviado por email)
			c.JSON(http.StatusOK, gin.H{
				"success": true,
				"message": "Contato recebido com sucesso! Entraremos em contato em breve.",
				"data":    contato,
			})
		})
	}

	// Inicia o servidor na porta 8080
	r.Run(":8080")
}
