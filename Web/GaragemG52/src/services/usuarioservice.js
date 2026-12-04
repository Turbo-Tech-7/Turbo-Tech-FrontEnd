<<<<<<< HEAD:Web/GaragemG52/src/services/usuarioservice.js
import { useFetch } from "../hooks/usefetch";
=======
import { useFetch } from "../hooks/useFetch";
>>>>>>> b6c8cd709a3c4737cb2be03c237cba86d07d9f63:Web/GaragemG52/src/services/usuarioService.js

const useUsuarioService = () => {
  const { httpConfig, loading, error, data } = useFetch();

  return {
    loading,
    error,
    data,
    listarUsuarios: async () => httpConfig("GET", "users"),
    buscarPorId: async (id) => httpConfig("GET", "users", null, null, id),
    buscarPorEmail: async (email) => httpConfig("GET", "users/findByEmail", null, { email }),
    atualizar: async (id, usuario) => httpConfig("PUT", "users", usuario, null, id),
    remover: async (id) => httpConfig("DELETE", "users", null, null, id),
  };
};

export { useUsuarioService };
export const usuarioService = useUsuarioService;
