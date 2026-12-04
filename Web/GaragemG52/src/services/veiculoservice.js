<<<<<<< HEAD:Web/GaragemG52/src/services/veiculoservice.js
import { useFetch } from "../hooks/usefetch";
=======
import { useFetch } from "../hooks/useFetch";
>>>>>>> b6c8cd709a3c4737cb2be03c237cba86d07d9f63:Web/GaragemG52/src/services/veiculoService.js

const useVeiculoService = () => {
  const { httpConfig, loading, error, data } = useFetch();

  return {
    loading,
    error,
    data,
    criar: async (placa) => httpConfig("POST", "veiculos/criar", null, null, placa),
    buscarPorId: async (id) => httpConfig("GET", "veiculos", null, null, id),
    buscarPorPlaca: async (placa) => httpConfig("GET", "veiculos/buscar-placa", null, { placa }),
    listar: async () => httpConfig("GET", "veiculos"),
    atualizar: async (id, veiculo) => httpConfig("PUT", "veiculos", veiculo, null, id),
    remover: async (id) => httpConfig("DELETE", "veiculos", null, null, id),
  };
};

export { useVeiculoService };
export const veiculoService = useVeiculoService;
