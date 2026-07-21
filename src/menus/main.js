import { isCancel, outro, select } from "@clack/prompts";
import { createtaskMenu } from "./create.js";
import { listTaskMenu } from "./list.js";

export async function mainMenu() {
    
    const option = await select({
        message: "Escolha o que deseja fazer",
        options: [
            {label: "Criar nova tarefa", value: "create"},
            {label: "Listar tarefas", value: "list"},
        {label: "Sair", value: "end"},
        ]
        
    })

    if(isCancel(option)) return;

     switch(option){
        case "create": {
            createtaskMenu();
            return
        }
        case "list": {
            listTaskMenu();
            return
        }
        default: {
            outro("Fim do programa")
        }
     }
    
}