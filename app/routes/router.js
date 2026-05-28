const express = require("express");
const router = express.Router();
const { taskController } = require("../controllers/tarefasController");

router.get("/", taskController.listTasks);
router.get("/cadastro", taskController.showCreateForm);
router.post("/nova-tarefa", taskController.createTask);
router.get("/desativar/:id", taskController.deactivateTask);
router.get("/remover/:id", taskController.deleteTask);
router.get("/teste-insert", taskController.testInsert);

module.exports = router;
