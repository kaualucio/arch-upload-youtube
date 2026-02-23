# Arch YouTube Upload

Uma plataforma simplificada de upload e visualização de vídeos, inspirada no YouTube, construída com uma arquitetura moderna e escalável.

## 🚀 Tecnologias

### Backend
- **[NestJS](https://nestjs.com/)**: Framework Node.js para aplicações eficientes e escaláveis.
- **[Prisma](https://www.prisma.io/)**: ORM para interação com o banco de dados.
- **[PostgreSQL](https://www.postgresql.org/)**: Banco de dados relacional.
- **[AWS S3](https://aws.amazon.com/s3/)**: Armazenamento de arquivos de vídeo.

### Frontend
- **[React](https://react.dev/) + [Vite](https://vitejs.dev/)**: Biblioteca para interfaces e build tool rápida.
- **[Shaka Player](https://github.com/shaka-project/shaka-player)**: Biblioteca para reprodução de vídeo adaptativa.
- **[Lucide React](https://lucide.dev/)**: Biblioteca de ícones.

---

## 📦 Estrutura do Projeto

O projeto está dividido em duas partes principais:
- `backend/`: API NestJS que gerencia o upload e os metadados dos vídeos.
- `frontend/`: Aplicação React para navegação e reprodução de vídeos.

---

## 🛠️ Como Rodar

### Pré-requisitos
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) instalados.
- Ou [Node.js](https://nodejs.org/) (v18+) e um banco PostgreSQL local.

### 1. Configuração de Ambiente

No diretório `backend/`, crie um arquivo `.env` (ou use o existente) com as seguintes variáveis:

```env
DATABASE_URL="postgresql://postgres:postgres@db:5432/upload-videos"
AWS_ACCESS_KEY_ID="sua_chave"
AWS_SECRET_ACCESS_KEY="seu_segredo"
AWS_S3_REGION="sua_regiao"
AWS_S3_BUCKET="seu_bucket"
```

### 2. Rodando com Docker (Recomendado)

Na raiz do projeto, execute:

```bash
docker-compose up --build
```

Isso iniciará:
- Frontend em `http://localhost:5173`
- Backend em `http://localhost:3000`
- Banco de Dados PostgreSQL na porta `5432`

---

### 3. Rodando Manualmente

#### Banco de Dados
Certifique-se de ter um PostgreSQL rodando e a `DATABASE_URL` configurada no `backend/.env`.

#### Backend
```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm run start:dev
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 📝 Funcionalidades
- [x] Upload de vídeos para AWS S3.
- [x] Listagem de vídeos enviados.
- [x] Player de vídeo com Shaka Player.
- [x] Interface minimalista e responsiva.
