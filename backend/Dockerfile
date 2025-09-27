# Build stage
FROM golang:1.21-alpine AS builder

WORKDIR /app

# Copiar go.mod e go.sum primeiro para aproveitar o cache do Docker
COPY go.mod go.sum ./

# Download das dependências
RUN go mod download

# Copiar o código-fonte
COPY . .

# Build da aplicação
RUN CGO_ENABLED=0 GOOS=linux go build -o main .

# Runtime stage
FROM alpine:latest

# Instalar certificados SSL
RUN apk --no-cache add ca-certificates

WORKDIR /root/

# Copiar o binário da aplicação
COPY --from=builder /app/main .

# Expor a porta 8080
EXPOSE 8080

# Comando para executar a aplicação
CMD ["./main"]
