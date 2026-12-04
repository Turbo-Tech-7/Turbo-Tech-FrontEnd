<<<<<<< HEAD:Web/GaragemG52/src/services/dashboardservice.js
import { useFetch } from "../hooks/usefetch";
=======
import { useFetch } from "../hooks/useFetch";
>>>>>>> b6c8cd709a3c4737cb2be03c237cba86d07d9f63:Web/GaragemG52/src/services/dashboardService.js

const useDashboardService = () => {
  const { httpConfig, loading, error, data } = useFetch();

  return {
    loading,
    error,
    data,
    buscarVisaoGeral: async (filtro = "MES") => httpConfig("GET", "dashboard/visao-geral", null, { filtro }),
    buscarRelatorioFinanceiro: async (filtro = "MES") => httpConfig("GET", "dashboard/relatorio-financeiro", null, { filtro }),
    buscarRelatorioOrcamentos: async (filtro = "mes") => httpConfig("GET", "dashboard/orcamentos", null, { filtro }),
    buscarRelatorioPecas: async (filtro = "mes") => httpConfig("GET", "dashboard/pecas", null, { filtro }),
    buscarRelatorioClientes: async (filtro = "mes") => httpConfig("GET", "dashboard/clientes", null, { filtro }),
  };
};

export { useDashboardService };
export const dashboardService = useDashboardService;
