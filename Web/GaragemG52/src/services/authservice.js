<<<<<<< HEAD:Web/GaragemG52/src/services/authservice.js
import { useFetch } from "../hooks/usefetch"
=======
import { useFetch } from "../hooks/useFetch"
>>>>>>> b6c8cd709a3c4737cb2be03c237cba86d07d9f63:Web/GaragemG52/src/services/authService.js

const useAuthService = () => {

  const { httpConfig, loading, error, data} = useFetch()

  return {
    loading,
    error,
    data,
    
    login: async (credentials) => {
      return httpConfig("POST", "auth/login", credentials);
    },
    
    register: async (usuario) => {
      return httpConfig("POST", "auth/register", usuario);
    },

    verifyLoginCode: async (codigo) => {
      return httpConfig("POST", "auth/login/verify", { codigo });
    },

    forgotPassword: async (email) => {
      return httpConfig("POST", "auth/forgot-password", null, { email });
    },

    resetPassword: async (token, novaSenha) => {
      return httpConfig("POST", "auth/reset-password", null, { token, novaSenha });
    },
  }
};

export { useAuthService };
export const authService = useAuthService;
