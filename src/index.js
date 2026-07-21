import chalk from "chalk";
import { intro } from "@clack/prompts";
import { mainMenu } from "./menus/main.js";

intro(`${chalk.bgGreen(" Tarefas ")}`)

mainMenu();