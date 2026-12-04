<<<<<<< HEAD:Web/GaragemG52/src/services/fornecedorservice.js
import { useFetch } from "../hooks/usefetch";
=======
import { useFetch } from "../hooks/useFetch";
>>>>>>> b6c8cd709a3c4737cb2be03c237cba86d07d9f63:Web/GaragemG52/src/services/fornecedorService.js

const useFornecedorService = () => {
  const { httpConfig, loading, error, data } = useFetch();

  return {
    loading,
    error,
    data,
    criar: async (fornecedor) => httpConfig("POST", "fornecedores", fornecedor),
    buscarPorId: async (id) => httpConfig("GET", "fornecedores", null, null, id),
    listar: async () => httpConfig("GET", "fornecedores"),
    buscarPorNome: async (nome) => httpConfig("GET", "fornecedores/buscar-nome", null, { nome }),
    atualizar: async (id, fornecedor) => httpConfig("PUT", "fornecedores", fornecedor, null, id),
    remover: async (id) => httpConfig("DELETE", "fornecedores", null, null, id),
  };
};

export { useFornecedorService };
export const fornecedorService = useFornecedorService;
