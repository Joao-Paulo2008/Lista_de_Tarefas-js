# Lista de Tarefas (CLI)

Aplicação de linha de comando para gerenciamento de tarefas (to-do list), construída em Node.js com interface interativa no terminal.

## ✨ Funcionalidades

- Criar novas tarefas (impede nomes duplicados)
- Listar tarefas cadastradas, com status colorido
- Editar o nome de uma tarefa
- Editar o status de uma tarefa
- Deletar tarefas
- Persistência dos dados em arquivo `task.json`

## 🛠️ Tecnologias utilizadas

- [Node.js](https://nodejs.org/) (ES Modules)
- [@clack/prompts](https://github.com/natemoo-re/clack) — prompts interativos no terminal (`select`, `text`, `intro`, `outro`, `log`, `isCancel`)
- [chalk](https://github.com/chalk/chalk) — estilização de texto no terminal (cores de fundo, sublinhado, etc)

## 📁 Estrutura do projeto

```
.
├── index.js                # Ponto de entrada da aplicação
├── task.json                # Arquivo de persistência das tarefas (gerado automaticamente)
├── manager/
│   └── tasks.js             # taskManager: CRUD, leitura/escrita em disco, cores de status
└── menus/
    ├── main.js              # Menu principal
    ├── create.js            # Menu de criação de tarefa
    ├── list.js               # Menu de listagem de tarefas
    └── update.js             # Menu de edição/remoção de tarefa
```

## 📝 Modelo de dados de uma tarefa

```javascript
const task = {
    name: "Nome da tarefa",
    status: "em andamento", // "em andamento" | "concluída" | "cancelada"
    createdAt: new Date().toISOString()
}
```

As tarefas ficam em um `Map` (`taskManager.tasks`), indexado pelo `name`, e são persistidas em `task.json` a cada alteração via `taskManager.save()`.

## 🚀 Como executar

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Execute a aplicação:
   ```bash
   node index.js
   ```

Na primeira execução, o arquivo `task.json` é criado automaticamente (vazio) caso não exista.

## 🧭 Fluxo de uso

1. Ao iniciar, o **menu principal** (`main.js`) é exibido com as opções:
   - **Criar nova tarefa**
   - **Listar tarefas**
   - **Sair**
2. Ao **criar** uma tarefa, é solicitado um nome (não pode repetir um já existente); a tarefa é criada com status `em andamento`.
3. Ao **listar**, as tarefas aparecem com status colorido; selecionando uma, abre-se o **menu de edição**, onde é possível:
   - Editar o nome da tarefa
   - Editar o status da tarefa
   - Deletar a tarefa
   - Voltar à listagem

## 📌 Status disponíveis

| Status         | Cor no terminal |
|----------------|------------------|
| `em andamento` | 🟧 laranja        |
| `concluída`    | 🟩 verde          |
| `cancelada`    | 🟥 vermelho       |

## 🤝 Contribuindo

Sugestões e melhorias são bem-vindas! Sinta-se à vontade para abrir uma *issue* ou *pull request*.

## 📄 Licença

Este projeto está sob a licença MIT.
