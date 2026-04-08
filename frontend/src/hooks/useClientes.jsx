import { useEffect, useState } from "react";
import { getClientesRequest } from "../api/Client.api"; // ← corregido el nombre

function useClientes(reload) {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    const getClientes = async () => {
      try {
        const t = await getClientesRequest();
        setClientes(t.data); // ← sin .filter(), GraphQL ya trae solo activos
      } catch (error) {
        console.error(error);
      }
    };
    getClientes();
  }, [reload]);

  return clientes;
}

export default useClientes;