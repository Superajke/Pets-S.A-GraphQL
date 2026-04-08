import { useEffect, useState } from "react";
import { getReporteRequest } from "../api/Reporte.api"; // ← nombre igual, OK

function useReporte() {
  const [reporte, setReporte] = useState([]);

  useEffect(() => {
    const getReporte = async () => {
      try {
        const response = await getReporteRequest();
        setReporte(response.data); // ← ya estaba bien
      } catch (error) {
        console.error(error);
      }
    };
    getReporte();
  }, []);

  return reporte;
}

export default useReporte;