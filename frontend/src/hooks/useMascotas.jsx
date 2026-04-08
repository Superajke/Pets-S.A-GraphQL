import { useEffect, useState } from "react";
import { getMascotaRequest } from "../api/Mascota.api"; // ← nombre igual, OK

function useMascotas(reload) {
  const [mascotas, setMascotas] = useState([]);

  useEffect(() => {
    const getMascotas = async () => {
      try {
        const t = await getMascotaRequest();
        setMascotas(t.data); // ← sin .filter()
      } catch (error) {
        console.error(error);
      }
    };
    getMascotas();
  }, [reload]);

  return mascotas;
}

export default useMascotas;