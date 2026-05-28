const pool = require("../../config/pool_conexoes");

// Modelo para gerenciar tarefas no banco de dados
const taskModel = {

    // Obtém todas as tarefas ativas (não deletadas logicamente)
    getAllActiveTasks: async () => {
        const [rows] = await pool.query(
            "SELECT * FROM tarefas WHERE status_tarefa = 1"
        );
        return rows;
    },

    // Obtém uma tarefa específica por ID, se estiver ativa
    getTaskById: async (id) => {
        const [rows] = await pool.query(
            "SELECT * FROM tarefas WHERE status_tarefa = 1 AND id_tarefa = ?",
            [id]
        );
        return rows;
    },

    // Adiciona uma nova tarefa ao banco
    addTask: async (data) => {
        /*
            Formato esperado:
            { nome: "nome da tarefa", prazo: "YYYY-MM-DD" }
        */
        if (!data.nome || !data.prazo) {
            throw new Error("Os campos nome e prazo são obrigatórios.");
        }
        const [result] = await pool.query(
            "INSERT INTO tarefas (`nome_tarefa`, `prazo_tarefa`) VALUES (?, ?)",
            [data.nome, data.prazo]
        );
        return result;
    },

    // Exclusão física: remove permanentemente o registro do banco
    deleteTaskPermanently: async (id) => {
        const [result] = await pool.query(
            "DELETE FROM tarefas WHERE id_tarefa = ?",
            [id]
        );
        return result;
    },

    // Exclusão lógica: desativa a tarefa sem removê-la
    deactivateTask: async (id) => {
        const [result] = await pool.query(
            "UPDATE tarefas SET status_tarefa = 0 WHERE id_tarefa = ?",
            [id]
        );
        return result;
    },

};

module.exports = { taskModel };
