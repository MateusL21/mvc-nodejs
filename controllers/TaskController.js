const { where } = require("sequelize");
const Task = require("../models/Task");

module.exports = class TaskController {
  static createTask(req, res) {
    res.render("tasks/create");
  }
  static async createTaskSave(req, res) {
    // rota para salvar a tarefa, usamos o async/await para chamar essa função apenas quando o usuário salvar, isso se ve por estarmos usando banco de dados
    const task = {
      title: req.body.title,
      description: req.body.description,
      done: false, // o done vem false por padrão, indicando que a tarefa não foi concluída
    };

    await Task.create(task); // usamos o método create do sequelize para criar a tarefa no banco de dados

    res.redirect("/tasks"); // redirecionamos para a rota de tarefas após salvar
  }
  static async showTasks(req, res) {
    // criamos a função para mostrar as tarefas
    const tasks = await Task.findAll({ raw: true }); // usamos o método findAll do sequelize para buscar todas as tarefas no banco de dados, o raw: true é para retornar apenas os dados puros, sem os metadados do sequelize

    res.render("tasks/all", { tasks }); // {tasks} é usado para passar as tarefas do banco para a view
  }
  static async removeTask(req, res) {
    // função para remover a tarefa
    const id = req.body.id; // pegamos o id da tarefa que queremos remover do corpo da requisição

    await Task.destroy({ where: { id: id } }); // usamos o método destroy do sequelize para remover a tarefa do banco de dados, passando o id da tarefa que queremos remover

    res.redirect("/tasks"); // redirecionamos para a rota de tarefas após remover
  }
  static async updateTask(req, res) {
    const id = req.params.id;

    const task = await Task.findOne({ where: { id: id }, raw: true });
    res.render("tasks/edit", { task });
  }
  static async updateTaskSave(req, res) {
    // função para atualizar a tarefa
    const id = req.body.id; // pegamos o id da tarefa que queremos atualizar do corpo da requisição

    const task = {
      // criamos um objeto task com os novos dados da tarefa
      title: req.body.title,
      description: req.body.description,
    };

    await Task.update(task, { where: { id: id } }); // usamos o método update do sequelize para atualizar a tarefa no banco de dados, passando o id da tarefa que queremos atualizar
    res.redirect("/tasks"); // redirecionamos para a rota de tarefas após atualizar
  }

  static async toggleTaskStatus(req, res) {
    // função para alternar o status da tarefa
    const id = req.body.id; // pegamos o id da tarefa que queremos atualizar do corpo da requisição

    const task = {
      // criamos um objeto task com os novos dados da tarefa
      done: req.body.done === "true" ? false : true, // alternamos o status da tarefa, se done for true, setamos como false e vice-versa
    };

    await Task.update(task, { where: { id: id } }); // usamos o método update do sequelize para atualizar a tarefa no banco de dados, passando o id da tarefa que queremos atualizar

    res.redirect("/tasks");
  }
};
