<<<<<<< HEAD:Web/GaragemG52/src/services/clienteservice.js
import { useFetch } from "../hooks/usefetch"
=======
import { useFetch } from "../hooks/useFetch"
>>>>>>> b6c8cd709a3c4737cb2be03c237cba86d07d9f63:Web/GaragemG52/src/services/clienteService.js

const useClienteService = () => {

  const { httpConfig, loading, error, data} = useFetch()

  return {
    loading,
    error,
    data,

    listarClientes: async () => {
      return httpConfig("GET", "clientes-veiculos");
    },

    buscarPorId: async (id) => {
      return httpConfig("GET", "clientes-veiculos", null, null, id);
    },

    buscarPorPlaca: async (placa) => {
      return httpConfig("GET", "clientes-veiculos/buscar-placa", null, { placa });
    },

    buscarPorNome: async (nome) => {
      return httpConfig("GET", "clientes-veiculos/buscar-nome", null, { nome });
    },

    criar: async (cliente) => {
      return httpConfig("POST", "clientes-veiculos", cliente);
    },

    remover: async (id) => {
      return httpConfig("DELETE", `clientes-veiculos`, null, null, id);
    }

    }
  
};

export { useClienteService };
export const clienteService = useClienteService;
