// frontend/src/api/Medicamento.api.js
import { gqlRequest } from "./graphql";

export const getMedicamentoRequest = async () => {
  const data = await gqlRequest(`
    query {
      medicamentos {
        medicamento_id
        nombre
        descripcion
        dosis
        active
      }
    }
  `);
  return { data: data.medicamentos };
};

export const getMedicamentoByIdRequest = async (id) => {
  const data = await gqlRequest(`
    query GetMedicamento($id: Int!) {
      medicamento(id: $id) {
        medicamento_id
        nombre
        descripcion
        dosis
      }
    }
  `, { id: parseInt(id) });
  return { data: data.medicamento };
};

export const createMedicamentoRequest = async (med) => {
  const data = await gqlRequest(`
    mutation CrearMedicamento($nombre: String!, $descripcion: String!, $dosis: String!) {
      crearMedicamento(nombre: $nombre, descripcion: $descripcion, dosis: $dosis) {
        message id
      }
    }
  `, med);
  return { data: data.crearMedicamento };
};

export const updateMedicamentoRequest = async (id, med) => {
  const data = await gqlRequest(`
    mutation ActualizarMedicamento($id: Int!, $nombre: String!, $descripcion: String!, $dosis: String!) {
      actualizarMedicamento(id: $id, nombre: $nombre, descripcion: $descripcion, dosis: $dosis) {
        message
      }
    }
  `, { id: parseInt(id), ...med });
  return { data: data.actualizarMedicamento };
};

export const deleteMedicamentoRequest = async (id) => {
  const data = await gqlRequest(`
    mutation EliminarMedicamento($id: Int!) {
      eliminarMedicamento(id: $id) { message }
    }
  `, { id: parseInt(id) });
  return { data: data.eliminarMedicamento };
};