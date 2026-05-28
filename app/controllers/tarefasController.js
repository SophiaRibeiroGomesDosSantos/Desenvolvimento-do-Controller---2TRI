const { taskModel } = require("../models/taskModel");
const moment = require("moment");
moment.locale("pt-br");

const taskController = {

    listTasks: async (req, res) => {
        res.locals.moment = moment;
        try {
            const taskList = await taskModel.getAllActiveTasks();
            res.render("pages/index", { listaTarefas: taskList, erro: null });
        } catch (error) {
            console.error("Erro ao listar tarefas:", error.message);
            res.render("pages/index", { listaTarefas: [], erro: "Não foi possível carregar as tarefas." });
        }
    },

    showCreateForm: (req, res) => {
        res.render("pages/cadastro", { erro: null, sucesso: null });
    },

    createTask: async (req, res) => {
        try {
            await taskModel.addTask({ nome: req.body.nome, prazo: req.body.prazo });
            res.redirect("/");
        } catch (error) {
            console.error("Erro ao criar tarefa:", error.message);
            res.render("pages/cadastro", { erro: error.message, sucesso: null });
        }
    },

    deactivateTask: async (req, res) => {
        try {
            const result = await taskModel.deactivateTask(req.params.id);
            if (result.affectedRows === 0) return res.status(404).send("Tarefa não encontrada.");
            res.redirect("/");
        } catch (error) {
            console.error("Erro ao desativar tarefa:", error.message);
            res.status(500).send("Erro ao excluir tarefa.");
        }
    },

    deleteTask: async (req, res) => {
        try {
            const result = await taskModel.deleteTaskPermanently(req.params.id);
            if (result.affectedRows === 0) return res.status(404).send("Tarefa não encontrada.");
            res.redirect("/");
        } catch (error) {
            console.error("Erro ao deletar tarefa:", error.message);
            res.status(500).send("Erro ao deletar tarefa.");
        }
    },

    testInsert: async (req, res) => {
        try {
            const result = await taskModel.addTask({ nome: "limpar gabinete PC", prazo: "2026-03-23" });
            res.json(result);
        } catch (erro) {
            console.error("teste-insert:", erro.message);
            res.status(500).json({ erro: erro.message });
        }
    },

};

module.exports = { taskController };
