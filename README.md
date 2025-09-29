# Movie Library API 🎬

API RESTful para gerenciamento de uma biblioteca de filmes e tags, construída com NestJS. O projeto inclui autenticação de usuários baseada em JWT, operações CRUD completas para filmes e tags, e um relacionamento Muitos-para-Muitos entre eles.

---

## ✨ Features

- **Autenticação JWT**: Endpoints de `signup` e `signin` para registro e login de usuários.
- **Rotas Protegidas**: Acesso aos endpoints principais somente com um token de autenticação válido.
- **CRUD de Filmes**: Crie, leia, atualize e delete filmes.
- **CRUD de Tags**: Crie, leia, atualize e delete tags (gêneros, temas, etc.).
- **Relacionamento N-N**: Associe múltiplas tags a um filme e vice-versa.
- **Validação de Dados**: Uso de DTOs e `class-validator` para garantir a integridade dos dados de entrada.
- **Documentação de API**: Geração automática de documentação interativa com Swagger (OpenAPI).

---

## 🛠️ Tecnologias Utilizadas

- **Backend**: [NestJS](https://nestjs.com/)
- **ORM**: [TypeORM](https://typeorm.io/)
- **Banco de Dados**: [PostgreSQL](https://www.postgresql.org/)
- **Containerização**: [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)
- **Autenticação**: [JWT (JSON Web Tokens)](https://jwt.io/) com [Passport.js](http://www.passportjs.org/)
- **Validação**: `class-validator` e `class-transformer`
- **Documentação**: [Swagger (OpenAPI)](https://swagger.io/)

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:

- [Node.js](https://nodejs.org/en/) (v18 ou superior)
- [NPM](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- [Docker](https://www.docker.com/products/docker-desktop/) e [Docker Compose](https://docs.docker.com/compose/install/)

### Passo a Passo

1.  **Clone o repositório:**

    ```bash
    git clone [https://github.com/gacneto/nestjs-movie-library-api.git](https://github.com/gacneto/nestjs-movie-library-api.git)
    cd nestjs-movie-library-api
    ```

2.  **Instale as dependências:**

    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    Crie um arquivo chamado `.env` na raiz do projeto, copiando o conteúdo do arquivo `.env.example` (se houver) ou usando o modelo abaixo:

    ```env
    # Segredo para a assinatura do token JWT
    JWT_SECRET=seuSegredoSuperSecreto
    ```

4.  **Inicie o banco de dados com Docker:**
    Este comando irá criar e iniciar um container PostgreSQL em background.

    ```bash
    docker-compose up -d
    ```

5.  **Rode a aplicação:**
    ```bash
    npm run start:dev
    ```

A aplicação estará rodando em `http://localhost:3000`.

---

## 📖 Documentação da API

Com a aplicação rodando, a documentação completa e interativa da API, gerada pelo Swagger, está disponível em:

**[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

Você pode usar a interface do Swagger para testar todos os endpoints, incluindo a autenticação.

### Fluxo de Teste

1.  Use o endpoint `POST /auth/signup` para criar um novo usuário.
2.  Use o endpoint `POST /auth/signin` com as mesmas credenciais para obter um `access_token`.
3.  Clique no botão "Authorize" no topo da página do Swagger e cole o token no formato `Bearer <seu_token>`.
4.  Agora você pode testar os endpoints protegidos de `tags` e `movies`.

---

## 🗺️ Endpoints da API

### Auth (`/auth`)

- `POST /signup` - Registra um novo usuário.
- `POST /signin` - Autentica um usuário e retorna um token JWT.

### Tags (`/tags`) - `PROTEGIDO`

- `POST /` - Cria uma nova tag.
- `GET /` - Lista todas as tags.
- `GET /:id` - Busca uma tag pelo ID.
- `PATCH /:id` - Atualiza uma tag.
- `DELETE /:id` - Remove uma tag.

### Movies (`/movies`) - `PROTEGIDO`

- `POST /` - Cria um novo filme, associando a tags existentes.
- `GET /` - Lista todos os filmes.
- `GET /:id` - Busca um filme pelo ID.
- `PATCH /:id` - Atualiza um filme.
- `DELETE /:id` - Remove um filme.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

_Desenvolvido por [Lucas Barcelar](https://github.com/gacneto)_
