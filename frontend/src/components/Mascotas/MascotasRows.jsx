// src/components/Mascotas/MascotasRows.jsx
import React from "react";
import useMascotas from "../../hooks/useMascotas";
import FuncionMascota from "./FuncionMascota";
import DeleteMascota from "./DeleteMascota";

function MascotasRows({ onEditMascota, onDeleteSuccess, reload }) {
  const mascotas = useMascotas(reload);

  return (
    <>
      {mascotas.map((mascota, index) => (
        <tr key={mascota.mascota_id}>
          <td>{index + 1}</td>
          <td>{mascota.identificacion}</td>
          <td>{mascota.nombre}</td>
          <td>{mascota.raza}</td>
          <td>{mascota.edad}</td>
          <td>{mascota.peso}</td>
          <td>
            {mascota.cliente
              ? `${mascota.cliente.nombres} ${mascota.cliente.apellidos}`
              : ""}
          </td>
          <td>{mascota.medicamento?.nombre || ""}</td>
          <td>
            <FuncionMascota
              mascota={mascota}
              onEditMascota={onEditMascota}
            />
          </td>
          <td>
            <DeleteMascota
              mascota={mascota}
              onDeleteSuccess={onDeleteSuccess}
            />
          </td>
        </tr>
      ))}
    </>
  );
}

export default MascotasRows;