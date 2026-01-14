import { useState } from "react";

// Componente responsável por exibir o formulário de adição de tarefas
function AddTasks({ onAddTaskSubmit }) {
  // Estado para armazenar o valor do campo de título
  const [title, setTitle] = useState("");
  // Estado para armazenar o valor do campo de descrição
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      {/* Campo de input para o título da tarefa. O valor é controlado pelo estado 'title'. */}
      <input
        type="text"
        placeholder="Digite o título da tarefa"
        className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
        value={title}
        onChange={(event) => setTitle(event.target.value)} // Atualiza o estado do título a cada digitação
      />

      {/* Campo de input para a descrição da tarefa. O valor é controlado pelo estado 'description'. */}
      <input
        type="text"
        placeholder="Digite a descrição da tarefa"
        className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md"
        value={description}
        onChange={(event) => setDescription(event.target.value)} // Atualiza o estado da descrição a cada digitação
      />

      {/* Botão que, ao ser clicado, valida os campos e chama a função de adição de tarefa */}
      <button
        onClick={() => {
          // Verifica se ambos os campos estão preenchidos antes de adicionar
          if (title.trim() === "" || description.trim() === "") {
            return alert(
              "Por favor, preencha o título e a descrição da tarefa."
            );
          }
          // Chama a função recebida por props para adicionar a tarefa
          onAddTaskSubmit(title, description);
          // Limpa os campos após adicionar
          setTitle("");
          setDescription("");
        }}
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTasks;
