const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("nodemvc", "root", "", {
  // sets the config of the db
  host: "localhost",
  dialect: "mysql",
});

try {
  sequelize.authenticate(); // creates the connection with the database
  console.log("Conectado ao banco com sucesso!");
} catch (err) {
  console.log(`Não foi possível conectar ${err}`);
}
module.exports = sequelize;
