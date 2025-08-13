const express = require("express");
const exphbs = require("express-handlebars");
const path = require("path");
const conn = require("./db/conn");

const app = express();

app.engine(
  "handlebars",
  exphbs.engine({
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views/layouts"),
  })
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("home");
});

const tasksRouter = require("./routes/tasksRoutes");
app.use("/tasks", tasksRouter);

conn
  .sync()
  .then(() => {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
      console.log(`Views path: ${path.join(__dirname, "views")}`);
    });
  })
  .catch((err) => {
    console.error("Erro ao conectar/sincronizar com o banco:", err);
  });
