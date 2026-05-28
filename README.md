# Aplicação de Gerenciamento de Tarefas

Uma aplicação web simples para gerenciar tarefas, construída com Node.js, Express, EJS e MySQL.

## Funcionalidades

- Listar tarefas ativas
- Adicionar novas tarefas
- Desativar tarefas (exclusão lógica)
- Remover tarefas permanentemente (rota de teste)

## Tecnologias Utilizadas

- **Backend**: Node.js, Express
- **Frontend**: EJS, HTML, CSS
- **Banco de Dados**: MySQL
- **Outros**: Moment.js para datas

## Instalação

1. Clone o repositório:
   ```bash
   git clone <url-do-repositorio>
   cd <nome-do-projeto>
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o banco de dados:
   - Execute o script `config/script_bd.sql` no MySQL para criar a base de dados e tabelas.

4. Configure as variáveis de ambiente:
   - Crie um arquivo `.env` na raiz do projeto com:
     ```
     APP_PORT=3000
     DB_HOST=localhost
     DB_USER=seu_usuario
     DB_PASSWORD=sua_senha
     DB_NAME=lista-tarefas
     ```

5. Execute a aplicação:
   ```bash
   npm start
   ```

6. Acesse no navegador: `http://localhost:3000`

## Estrutura do Projeto

- `app.js`: Arquivo principal da aplicação
- `app/controllers/`: Controladores da aplicação
- `app/models/`: Modelos para interação com o banco
- `app/routes/`: Definição das rotas
- `app/views/`: Templates EJS
- `config/`: Configurações do banco de dados
- `public/`: Arquivos estáticos (CSS, JS, imagens)

## Rotas Principais

- `GET /`: Lista todas as tarefas ativas
- `GET /cadastro`: Formulário para nova tarefa
- `POST /nova-tarefa`: Salva nova tarefa
- `GET /desativar/:id`: Desativa uma tarefa
- `GET /remover/:id`: Remove permanentemente uma tarefa

## Contribuição

Sinta-se à vontade para contribuir com melhorias!
