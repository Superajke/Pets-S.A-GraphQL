// backend/graphql/typeDefs.js
export const typeDefs = `#graphql

  type Cliente {
    cliente_id: Int
    cedula: String
    nombres: String
    apellidos: String
    direccion: String
    telefono: String
    active: Int
  }

  type Medicamento {
    medicamento_id: Int
    nombre: String
    descripcion: String
    dosis: String
    active: Int
  }

  type Mascota {
    mascota_id: Int
    identificacion: String
    nombre: String
    raza: String
    edad: Int
    peso: Float
    active: Int
    cliente_id: Int
    medicamento_id: Int
    cliente: Cliente
    medicamento: Medicamento
  }

  type Reporte {
    cliente: String
    telefono: String
    mascota: String
    raza: String
    medicamento: String
    dosis: String
  }

  type MutationResponse {
    message: String
    id: Int
  }

  type Query {
    clientes: [Cliente]
    cliente(id: Int!): Cliente
    medicamentos: [Medicamento]
    medicamento(id: Int!): Medicamento
    mascotas: [Mascota]
    mascota(id: Int!): Mascota
    reporte: [Reporte]
  }

  type Mutation {
    crearCliente(cedula: String!, nombres: String!, apellidos: String!, direccion: String!, telefono: String!): MutationResponse
    actualizarCliente(id: Int!, cedula: String!, nombres: String!, apellidos: String!, direccion: String!, telefono: String!): MutationResponse
    eliminarCliente(id: Int!): MutationResponse

    crearMedicamento(nombre: String!, descripcion: String!, dosis: String!): MutationResponse
    actualizarMedicamento(id: Int!, nombre: String!, descripcion: String!, dosis: String!): MutationResponse
    eliminarMedicamento(id: Int!): MutationResponse

    crearMascota(identificacion: String!, nombre: String!, raza: String!, edad: Int!, peso: Float!, cliente_id: Int!, medicamento_id: Int!): MutationResponse
    actualizarMascota(id: Int!, identificacion: String!, nombre: String!, raza: String!, edad: Int!, peso: Float!, cliente_id: Int!, medicamento_id: Int!): MutationResponse
    eliminarMascota(id: Int!): MutationResponse
  }
`;