import { isCancel, log, select, tasks } from "@clack/prompts";
import { taskManager } from "../manager/tasks.js";
import chalk from "chalk";
import { mainMenu } from "./main.js";
import { listTaskMenu } from "./list.js";

export async function updateTaskMenu(taskName) {
    
    const task = taskManager.tasks.get(taskName)

    const formateDate = new Date(task.createdAt).toLocaleDateString();
    const status = taskManager.ColorStatus(task.status)

    log.info([
        `Tarefa: ${task.name}`,
        `Status: ${task.status}`,
        `Criado em: ${chalk.bgGrey(formateDate)}`
    ].join("\n"))

    const selected = await select({
        message: "selecione o que deseja fazer",
        options:[
            {label: "Editar nome da tarefa", value: "nome"},
            {label: "Editar status da tarefa", value: "status"},
            {label: "Deletar", value: "delete"},
            {label: "voltar", value: "back"},
        ]
    })
    
    if(isCancel(selected)){
        listTaskMenu()
        return
    }

    switch(selected){
        case "nome":{
            const oldTaskName = task.name
            const newTaskName = await text({
                message: "Digite o novo nome da tarefa",
                validate(input){
                    if(taskManager.tasks.has(input)){
                        return "Ja existe uma tarefa com esse nome!"
                    }
                    }
            })  
            if(isCancel(newTaskName)){
                updateTaskMenu(oldTaskName);
                return  
            }
               
             taskManager.tasks.delete(oldTaskName);
             const updtadTask = {...task, name: newTaskName}
             taskManager.tasks.set(newTaskName, updtadTask);
             taskManager.save();
             updateTaskMenu(newTaskName)

        }
        case "status":{
            const TaskStatus = [
                "em andamento",
                "concluída",
                "cancelada"
            ]

            const options = TaskStatus.filter(status => status !== task.status).map(status => ({
                label: status, value: status
            }))

            const status = await select({
                message:"Selecione o novo status da tarefa",
                options
            })

            if(isCancel(status)){
                updateTaskMenu(taskName);
                return;
            }

            taskManager.tasks.set(taskName, {...task, })
            taskManager.save()
            updateTaskMenu(taskName) 
            return
        }
        case "delete":{
           taskManager.tasks.delete(taskName) 
           taskManager.save()
        }
        case "back":{
            listTaskMenu();
            return 
        }

    }



}