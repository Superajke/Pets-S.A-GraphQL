import { useEffect, useState } from "react";
import { getMedicamentoRequest } from "../api/Medicamento.api"; // ← nombre igual, OK

function useMedicamentos(reload) {
  const [medicamentos, setMedicamentos] = useState([]);

  useEffect(() => {
    const getMedicamentos = async () => {
      try {
        const t = await getMedicamentoRequest();
        setMedicamentos(t.data); // ← sin .filter()
      } catch (error) {
        console.error(error);
      }
    };
    getMedicamentos();
  }, [reload]);

  return medicamentos;
}

export default useMedicamentos;