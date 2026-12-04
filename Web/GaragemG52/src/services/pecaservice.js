<<<<<<< HEAD:Web/GaragemG52/src/services/pecaservice.js
import { useFetch } from "../hooks/usefetch";
=======
import { useFetch } from "../hooks/useFetch";
>>>>>>> b6c8cd709a3c4737cb2be03c237cba86d07d9f63:Web/GaragemG52/src/services/pecaService.js

const usePecaService = () => {
  const { httpConfig, loading, error, data } = useFetch();

  return {
    loading,
    error,
    data,
    buscarPorNome: async (nomePeca, pageable = {}) => httpConfig(
      "GET",
      "pecas/buscar-nome",
      null,
      { nomePeca, ...pageable },
    ),
    buscarPorValor: async (precoPeca) => httpConfig("GET", "pecas/buscar-valor", null, { precoPeca }),
  };
};

export { usePecaService };
export const pecaService = usePecaService;
