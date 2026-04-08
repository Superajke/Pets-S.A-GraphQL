// backend/graphql/resolvers.js
import { pool } from "../db.js";

export const resolvers = {
  Query: {
    clientes: async () => {
      const [rows] = await pool.query("SELECT * FROM clientes WHERE active = 1 ORDER BY cliente_id ASC");
      return rows;
    },
    cliente: async (_, { id }) => {
      const [rows] = await pool.query("SELECT * FROM clientes WHERE cliente_id = ?", [id]);
      return rows[0];
    },
    medicamentos: async () => {
      const [rows] = await pool.query("SELECT * FROM medicamentos WHERE active = 1 ORDER BY medicamento_id ASC");
      return rows;
    },
    medicamento: async (_, { id }) => {
      const [rows] = await pool.query("SELECT * FROM medicamentos WHERE medicamento_id = ?", [id]);
      return rows[0];
    },
    mascotas: async () => {
      const [rows] = await pool.query("SELECT * FROM mascotas WHERE active = 1 ORDER BY mascota_id ASC");
      return rows;
    },
    mascota: async (_, { id }) => {
      const [rows] = await pool.query("SELECT * FROM mascotas WHERE mascota_id = ?", [id]);
      return rows[0];
    },
    reporte: async () => {
      const [rows] = await pool.query(`
        SELECT
          CONCAT(c.nombres, ' ', c.apellidos) AS cliente,
          c.telefono,
          m.nombre AS mascota,
          m.raza,
          med.nombre AS medicamento,
          med.dosis
        FROM mascotas m
        INNER JOIN clientes c ON m.cliente_id = c.cliente_id
        INNER JOIN medicamentos med ON m.medicamento_id = med.medicamento_id
        WHERE m.active = 1 AND c.active = 1 AND med.active = 1
        ORDER BY c.nombres ASC
      `);
      return rows;
    },
  },

  Mascota: {
    cliente: async (mascota) => {
      const [rows] = await pool.query("SELECT * FROM clientes WHERE cliente_id = ?", [mascota.cliente_id]);
      return rows[0];
    },
    medicamento: async (mascota) => {
      const [rows] = await pool.query("SELECT * FROM medicamentos WHERE medicamento_id = ?", [mascota.medicamento_id]);
      return rows[0];
    },
  },

  Mutation: {
    crearCliente: async (_, { cedula, nombres, apellidos, direccion, telefono }) => {
      const [existe] = await pool.query("SELECT * FROM clientes WHERE cedula = ?", [cedula]);
      if (existe.length > 0) throw new Error("Cédula en uso");
      const [result] = await pool.query(
        "INSERT INTO clientes (cedula, nombres, apellidos, direccion, telefono) VALUES (?, ?, ?, ?, ?)",
        [cedula, nombres, apellidos, direccion, telefono]
      );
      return { message: "Cliente creado", id: result.insertId };
    },
    actualizarCliente: async (_, { id, cedula, nombres, apellidos, direccion, telefono }) => {
      await pool.query(
        "UPDATE clientes SET cedula=?, nombres=?, apellidos=?, direccion=?, telefono=? WHERE cliente_id=?",
        [cedula, nombres, apellidos, direccion, telefono, id]
      );
      return { message: "Cliente actualizado" };
    },
    eliminarCliente: async (_, { id }) => {
      const [rows] = await pool.query("SELECT active FROM clientes WHERE cliente_id = ?", [id]);
      if (rows.length === 0) throw new Error("Cliente no encontrado");
      const newActive = rows[0].active === 1 ? 0 : 1;
      await pool.query("UPDATE clientes SET active = ? WHERE cliente_id = ?", [newActive, id]);
      return { message: newActive === 0 ? "Cliente eliminado" : "Cliente restaurado" };
    },

    crearMedicamento: async (_, { nombre, descripcion, dosis }) => {
      const [result] = await pool.query(
        "INSERT INTO medicamentos (nombre, descripcion, dosis) VALUES (?, ?, ?)",
        [nombre, descripcion, dosis]
      );
      return { message: "Medicamento creado", id: result.insertId };
    },
    actualizarMedicamento: async (_, { id, nombre, descripcion, dosis }) => {
      await pool.query(
        "UPDATE medicamentos SET nombre=?, descripcion=?, dosis=? WHERE medicamento_id=?",
        [nombre, descripcion, dosis, id]
      );
      return { message: "Medicamento actualizado" };
    },
    eliminarMedicamento: async (_, { id }) => {
      const [rows] = await pool.query("SELECT active FROM medicamentos WHERE medicamento_id = ?", [id]);
      if (rows.length === 0) throw new Error("Medicamento no encontrado");
      const newActive = rows[0].active === 1 ? 0 : 1;
      await pool.query("UPDATE medicamentos SET active = ? WHERE medicamento_id = ?", [newActive, id]);
      return { message: newActive === 0 ? "Medicamento eliminado" : "Medicamento restaurado" };
    },

    crearMascota: async (_, { identificacion, nombre, raza, edad, peso, cliente_id, medicamento_id }) => {
      const [result] = await pool.query(
        "INSERT INTO mascotas (identificacion, nombre, raza, edad, peso, cliente_id, medicamento_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [identificacion, nombre, raza, edad, peso, cliente_id, medicamento_id]
      );
      return { message: "Mascota creada", id: result.insertId };
    },
    actualizarMascota: async (_, { id, identificacion, nombre, raza, edad, peso, cliente_id, medicamento_id }) => {
      await pool.query(
        "UPDATE mascotas SET identificacion=?, nombre=?, raza=?, edad=?, peso=?, cliente_id=?, medicamento_id=? WHERE mascota_id=?",
        [identificacion, nombre, raza, edad, peso, cliente_id, medicamento_id, id]
      );
      return { message: "Mascota actualizada" };
    },
    eliminarMascota: async (_, { id }) => {
      const [rows] = await pool.query("SELECT active FROM mascotas WHERE mascota_id = ?", [id]);
      if (rows.length === 0) throw new Error("Mascota no encontrada");
      const newActive = rows[0].active === 1 ? 0 : 1;
      await pool.query("UPDATE mascotas SET active = ? WHERE mascota_id = ?", [newActive, id]);
      return { message: newActive === 0 ? "Mascota eliminada" : "Mascota restaurada" };
    },
  },
};