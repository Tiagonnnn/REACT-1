// Importa hooks do React e componentes customizados
// Importa hooks do React para gerenciar estado e efeitos colaterais
import { useEffect, useState } from "react";
// Importa componentes customizados para adicionar e listar tarefas
import AddTasks from "./components/AddTasks";
import Tasks from "./components/Tasks";

function App() {
  // Estado das tarefas, inicializado a partir do localStorage.
  // Isso garante que, ao recarregar a página, as tarefas persistam.
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  // Sempre que o array de tarefas mudar, salva o novo estado no localStorage.
  // Assim, as tarefas não se perdem ao atualizar ou fechar o navegador.
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Alterna o status de conclusão de uma tarefa ao clicar nela.
  // Se a tarefa já estiver concluída, desmarca; caso contrário, marca como concluída.
  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        // Inverte o valor de isCompleted apenas para a tarefa clicada
        return { ...task, isCompleted: !task.isCompleted };
      }
      // Retorna as demais tarefas sem alteração
      return task;
    });
    setTasks(newTasks);
  }

  // Remove uma tarefa do array pelo seu id.
  // Filtra todas as tarefas, removendo aquela cujo id foi passado.
  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }

  // Adiciona uma nova tarefa ao array de tarefas.
  // O id é gerado com base no tamanho atual do array (pode ser melhorado para evitar duplicidade).
  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: tasks.length + 1,
      title, // Título informado pelo usuário
      description, // Descrição informada pelo usuário
      isCompleted: false, // Nova tarefa sempre começa como não concluída
    };
    setTasks([...tasks, newTask]);
  }

  // Renderiza a interface principal do app, incluindo título, formulário e lista de tarefas.
  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        {/* Título do app */}
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de Tarefas
        </h1>

        {/* Formulário para adicionar tarefas */}
        <AddTasks onAddTaskSubmit={onAddTaskSubmit} />

        {/* Lista de tarefas */}
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
