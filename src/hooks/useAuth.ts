import { useQuery } from "@tanstack/react-query";
import { getUser } from "@/api/AuthAPI";

export const useAuth = () => {
  const { data, isError, isLoading } = useQuery({
    queryKey: ['user'], // Registro en memoria
    queryFn: getUser, //Se realizará la autenticación del usuario
    retry: 1, //Numero de veces que intentará realizar la autenticación
    refetchOnWindowFocus: false //recarga de datos cuando se cambia de ventana en el navegador
  })
  return {data, isError, isLoading}
}