import { useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeftIcon } from "lucide-react";

// Página de detalhes da tarefa, exibida ao clicar em "ver detalhes" de uma tarefa
function TaskPage() {
  // Obtém os parâmetros da URL (title e description) usando o hook do React Router
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title"); // Recupera o título da tarefa da URL
  const description = searchParams.get("description"); // Recupera a descrição da tarefa da URL
  const navigate = useNavigate(); // Permite navegação programática entre páginas

  // Renderiza a interface de detalhes, com botão de voltar e exibição dos dados
  return (
    <div className="h-screen w-screen bg-slate-500 p-6">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative mb-6">
          {/* Botão para voltar para a página anterior. Usa navigate(-1) para voltar na pilha de navegação. */}
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-0 bottom-0 text-slate-100"
          >
            <ChevronLeftIcon />
          </button>

          {/* Título fixo da página de detalhes */}
          <h1 className="text-3xl text-slate-100 font-bold text-center ">
            Detalhes da Tarefa
          </h1>
        </div>

        {/* Exibe o título e a descrição da tarefa recebidos pela URL */}
        <div className="bg-slate-200 p-4 rounded-md">
          <h2 className="text-xl text-slate-600 font-bold">{title}</h2>
          <p className="text-slate-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
