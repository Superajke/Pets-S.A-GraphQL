import { gqlRequest } from "./graphql";

export const getClientesRequest = async () => {
  const data = await gqlRequest(`
    query {
      clientes {
        cliente_id
        cedula
        nombres
        apellidos
        direccion
        telefono
        active
      }
    }
  `);
  return { data: data.clientes };
};

export const getClienteByIdRequest = async (id) => {
  const data = await gqlRequest(`
    query GetCliente($id: Int!) {
      cliente(id: $id) {
        cliente_id
        cedula
        nombres
        apellidos
        direccion
        telefono
      }
    }
  `, { id: parseInt(id) });
  return { data: data.cliente };
};

export const createClienteRequest = async (cliente) => {
  const data = await gqlRequest(`
    mutation CrearCliente(
      $cedula: String!, $nombres: String!, $apellidos: String!,
      $direccion: String!, $telefono: String!
    ) {
      crearCliente(
        cedula: $cedula, nombres: $nombres, apellidos: $apellidos,
        direccion: $direccion, telefono: $telefono
      ) { message id }
    }
  `, cliente);
  return { data: data.crearCliente };
};

export const updateClienteRequest = async (id, cliente) => {
  const data = await gqlRequest(`
    mutation ActualizarCliente(
      $id: Int!, $cedula: String!, $nombres: String!, $apellidos: String!,
      $direccion: String!, $telefono: String!
    ) {
      actualizarCliente(
        id: $id, cedula: $cedula, nombres: $nombres,
        apellidos: $apellidos, direccion: $direccion, telefono: $telefono
      ) { message }
    }
  `, { id: parseInt(id), ...cliente });
  return { data: data.actualizarCliente };
};

export const deleteClienteRequest = async (id) => {
  const data = await gqlRequest(`
    mutation EliminarCliente($id: Int!) {
      eliminarCliente(id: $id) { message }
    }
  `, { id: parseInt(id) });
  return { data: data.eliminarCliente };
};

// ── Aliases para compatibilidad con componentes existentes ──
export const getClientRequest     = getClientesRequest;
export const getClientByIdRequest = getClienteByIdRequest;
export const postClientRequest    = createClienteRequest;
export const createClientRequest  = createClienteRequest;
export const updateClientRequest  = updateClienteRequest;
export const deleteClientRequest  = deleteClienteRequest;