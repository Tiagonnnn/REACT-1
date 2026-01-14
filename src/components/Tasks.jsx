import { ChevronRightIcon, Trash2Icon } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Componente responsável por exibir a lista de tarefas cadastradas
function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  const navigate = useNavigate(); // Hook do React Router para navegação entre páginas

  // Função chamada ao clicar no botão de detalhes de uma tarefa
  // Monta a URL com os parâmetros da tarefa e navega para a página de detalhes
  function onSeeDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title); // Adiciona o título na query string
    query.set("description", task.description); // Adiciona a descrição na query string
    navigate(`/task?title=${task.title}&description=${task.description}`); // Redireciona para a página de detalhes
  }

  // Renderiza a lista de tarefas, cada uma com botões para concluir, ver detalhes e deletar
  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          {/* Botão para marcar/desmarcar tarefa como concluída. Aplica riscado se concluída. */}
          <button
            onClick={() => onTaskClick(task.id)}
            className={`bg-slate-400 text-left w-full text-white p-2 rounded-md 
          ${task.isCompleted && "line-through"}`}
          >
            {task.title}
          </button>

          {/* Botão para ver detalhes da tarefa. Leva para outra página. */}
          <button
            onClick={() => onSeeDetailsClick(task)}
            className="bg-slate-400 p-2 rounded-md text-white"
          >
            <ChevronRightIcon />
          </button>

          {/* Botão para deletar a tarefa da lista. */}
          <button
            onClick={() => onDeleteTaskClick(task.id)}
            className="bg-slate-400 p-2 rounded-md text-white"
          >
            <Trash2Icon />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
