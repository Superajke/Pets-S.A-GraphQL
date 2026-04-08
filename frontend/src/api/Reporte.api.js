// frontend/src/api/Reporte.api.js
import { gqlRequest } from "./graphql";

export const getReporteRequest = async () => {
  const data = await gqlRequest(`
    query {
      reporte {
        cliente
        telefono
        mascota
        raza
        medicamento
        dosis
      }
    }
  `);
  return { data: data.reporte };
};