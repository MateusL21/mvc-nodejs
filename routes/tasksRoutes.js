const express = require("express");
const router = express.Router();

const TaskController = require("../controllers/TaskController"); // essa linha e as de cima, estão importando as necessidades

router.get("/add", TaskController.createTask); // definindo as rotas, o caminho, chamando a var e o nome da função
router.post("/add", TaskController.createTaskSave); // criamos a rota para salvar a tarefa
router.post("/remove", TaskController.removeTask); // rota para remover a tarefa
router.get("/edit/:id", TaskController.updateTask); // rota para editar a tarefa")
router.post("/edit", TaskController.updateTaskSave); // rota para atualizar a tarefa
router.post("/updatestatus", TaskController.toggleTaskStatus); // rota para alternar o status da tarefa
router.get("/", TaskController.showTasks);

module.exports = router;
