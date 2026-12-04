import { Link } from "react-router-dom"
import "./css/home.css"

import CardCentral from "../components/cardcentral"
import CardCriarOrcamento from "../components/cardcriarorcamento"
import CardStatus from "../components/cardstatus"
import CardRelatorios from "../components/cardrelatorios"
import CardBuscarOrcamentos from "../components/cardbuscarorcamentos"
import CardBuscarClientes from "../components/cardbuscarclientes"
import CardVisaoGeral from "../components/cardvisaogeral"
import { useEffect } from "react"

function Home() {
  useEffect(() => {
    localStorage.removeItem("CacheCliente")
    localStorage.removeItem("CacheOrcamento")
  }, [])

  return (
    <>
      <div className="header">
        <CardCentral />
      </div>

      <div className="menu">

        <Link to="/criar-orcamento">
          <CardCriarOrcamento />
        </Link>

        <Link to="/status-orcamento">
          <CardStatus />
        </Link>

        <Link to="/relatorio-financeiro">
          <CardRelatorios />
        </Link>

        <Link to="/buscar-orcamentos">
          <CardBuscarOrcamentos />
        </Link>

        <Link to="/buscar-clientes">
          <CardBuscarClientes />
        </Link>

        <Link to="/visao-geral">
          <CardVisaoGeral />
        </Link>

      </div>
    </>
  )
}

export default Home
