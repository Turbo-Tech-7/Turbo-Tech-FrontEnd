
import Login from "./pages/login"
import Cadastro from "./pages/cadastro"
import CriarOrcamento from "./pages/criarorcamento"
import CadastrarCliente from "./pages/cadastrarcliente"
import CriarOrcamentoCliente from "./pages/criarorcamentocliente"
import VisualizarOrcamento from "./pages/visualizarorcamento"
import CancelarOrcamento from "./pages/cancelarorcamento"
import RelatorioOrcamentos from "./pages/relatorioorcamentos"
import RelatorioFinanceiro from "./pages/relatoriofinanceiro"
import PrivateRoute from "./components/routes/privateroute.jsx"

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Redirecionar from "./components/redirecionar.jsx"
import './app.css'
import Home from "./pages/home.jsx"
import RecuperarSenha from "./pages/recuperarsenha.jsx"
import RecuperarSenhaVerificar from "./pages/recuperarsenhaverificar"
import RecuperarNovaSenha from "./pages/recuperarnovasenha"
import VerificarConta from "./pages/verificarconta"
import VisaoGeral from "./pages/visaogeral"
import BuscarOrcamentos from "./pages/buscarorcamento.jsx"
import ListaOrcamento from "./pages/listaorcamento.jsx"
import BuscarCliente from "./pages/buscarclientes.jsx"
import ListarClientes from "./pages/listaclientes.jsx"
import StatusOrcamento from "./pages/statusorcamento"

function App() {

  return (
    <main>

      <BrowserRouter>
        <Routes>

          // Rotas públicas
          <Route path="/" element={<Redirecionar link="login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />

          <Route
            path="/recuperar-senha"
            element={<RecuperarSenha />}
          />

          <Route
            path="/recuperar-senha/verificar"
            element={<RecuperarSenhaVerificar />}
          />

          <Route
            path="/recuperar-senha/nova"
            element={<RecuperarNovaSenha />}
          />

          <Route
            path="/verificar-conta"
            element={<VerificarConta />}
          />

          // Rotas protegidas
          <Route element={<PrivateRoute />}>

            <Route path="/home" element={<Home />} />

            <Route
              path="/criar-orcamento"
              element={<CriarOrcamento />}
            />

            <Route
              path="/cadastrar-cliente"
              element={<CadastrarCliente />}
            />

            <Route
              path="/criar-orcamento-cliente"
              element={<CriarOrcamentoCliente />}
            />

            <Route
              path="/visualizar-orcamento"
              element={<VisualizarOrcamento />}
            />

            <Route
              path="/cancelar-orcamento"
              element={<CancelarOrcamento />}
            />

            <Route
              path="/visao-geral"
              element={<VisaoGeral />}
            />

            <Route
              path="/lista-orcamentos"
              element={<ListaOrcamento />}
            />

            <Route
              path="/buscar-orcamentos"
              element={<BuscarOrcamentos />}
            />

            <Route
              path="/relatorio-orcamentos"
              element={<RelatorioOrcamentos />}
            />

            <Route
              path="/relatorio-financeiro"
              element={<RelatorioFinanceiro />}
            />

            <Route
              path="/buscar-clientes"
              element={<BuscarCliente />}
            />

            <Route
              path="/lista-clientes"
              element={<ListarClientes />}
            />

            <Route
              path="/status-orcamento"
              element={<StatusOrcamento />}
            />

          </Route>

        </Routes>
      </BrowserRouter>

    </main>
  )
}

export default App








