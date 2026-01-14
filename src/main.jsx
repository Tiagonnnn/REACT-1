// Importa dependências principais do React e do React Router
// Importa StrictMode para ajudar a identificar problemas no React
import { StrictMode } from "react";
// Importa createRoot para renderizar o app na DOM
import { createRoot } from "react-dom/client";
// Importa o componente principal da aplicação
import App from "./App.jsx";
// Importa estilos globais
import "./index.css";
// Importa funções do React Router para criar e fornecer rotas
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// Importa a página de detalhes da tarefa
import TaskPage from "./pages/TaskPage.jsx";

// Define as rotas da aplicação. '/' leva ao App principal, '/task' leva à página de detalhes.
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // Página principal com lista e formulário
  },
  {
    path: "/task",
    element: <TaskPage />, // Página que mostra detalhes de uma tarefa
  },
]);

// Renderiza o app React dentro da div com id 'root' no HTML.
// StrictMode ativa verificações extras em desenvolvimento.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* RouterProvider fornece o contexto de rotas para toda a aplicação */}
    <RouterProvider router={router} />
  </StrictMode>
);
