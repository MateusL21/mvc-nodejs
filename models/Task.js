// models/Task.js
const { DataTypes } = require("sequelize");
const sequelize = require("../db/conn"); // Importe a instância diretamente

const Task = sequelize.define("Task", {
  // Use sequelize.define()
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  done: {
    type: DataTypes.BOOLEAN,
    allowNull: false, // os dados da nossa tabela, dois deles vem da view e o done vem false por padrão que significa 0 em boolean, indicando que a tarefa não foi concluida
  },
});

module.exports = Task;
