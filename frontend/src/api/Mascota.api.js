import { gqlRequest } from "./graphql";

export const getMascotasRequest = async () => {
  const data = await gqlRequest(`
    query {
      mascotas {
        mascota_id
        identificacion
        nombre
        raza
        edad
        peso
        active
        cliente_id
        medicamento_id
        cliente { nombres apellidos }
        medicamento { nombre }
      }
    }
  `);
  return { data: data.mascotas };
};

export const getMascotaByIdRequest = async (id) => {
  const data = await gqlRequest(`
    query GetMascota($id: Int!) {
      mascota(id: $id) {
        mascota_id
        identificacion
        nombre
        raza
        edad
        peso
        cliente_id
        medicamento_id
      }
    }
  `, { id: parseInt(id) });
  return { data: data.mascota };
};

export const createMascotaRequest = async (mascota) => {
  const data = await gqlRequest(`
    mutation CrearMascota(
      $identificacion: String!, $nombre: String!, $raza: String!,
      $edad: Int!, $peso: Float!, $cliente_id: Int!, $medicamento_id: Int!
    ) {
      crearMascota(
        identificacion: $identificacion, nombre: $nombre, raza: $raza,
        edad: $edad, peso: $peso, cliente_id: $cliente_id,
        medicamento_id: $medicamento_id
      ) { message id }
    }
  `, {
    ...mascota,
    edad: parseInt(mascota.edad),
    peso: parseFloat(mascota.peso),
    cliente_id: parseInt(mascota.cliente_id),
    medicamento_id: parseInt(mascota.medicamento_id),
  });
  return { data: data.crearMascota };
};

export const updateMascotaRequest = async (id, mascota) => {
  const data = await gqlRequest(`
    mutation ActualizarMascota(
      $id: Int!, $identificacion: String!, $nombre: String!, $raza: String!,
      $edad: Int!, $peso: Float!, $cliente_id: Int!, $medicamento_id: Int!
    ) {
      actualizarMascota(
        id: $id, identificacion: $identificacion, nombre: $nombre, raza: $raza,
        edad: $edad, peso: $peso, cliente_id: $cliente_id,
        medicamento_id: $medicamento_id
      ) { message }
    }
  `, {
    id: parseInt(id),
    ...mascota,
    edad: parseInt(mascota.edad),
    peso: parseFloat(mascota.peso),
    cliente_id: parseInt(mascota.cliente_id),
    medicamento_id: parseInt(mascota.medicamento_id),
  });
  return { data: data.actualizarMascota };
};

export const deleteMascotaRequest = async (id) => {
  const data = await gqlRequest(`
    mutation EliminarMascota($id: Int!) {
      eliminarMascota(id: $id) { message }
    }
  `, { id: parseInt(id) });
  return { data: data.eliminarMascota };
};

// ── Aliases para compatibilidad con componentes existentes ──
export const getMascotaRequest      = getMascotasRequest;
export const postMascotaRequest     = createMascotaRequest;
export const updateMascotaReq       = updateMascotaRequest;
export const deleteMascotaReq       = deleteMascotaRequest;