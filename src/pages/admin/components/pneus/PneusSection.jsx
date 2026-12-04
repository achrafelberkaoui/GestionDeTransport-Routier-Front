import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { apiRequest } from "../../../../services/api";
import { setPneus, supprimerPneu } from "../../../../features/pneus/pneuSlice";

import Modal from "../../../../components/common/Modal";
import PneusTable from "./PneusTable";
import PneuForm from "./PneuForm";

const initialForm = {
  reference: "",
  marque: "",
  etat: "neuf",
  kilometrageUsure: 0,
  seuilUsure: 50000,
  camion: "",
};

function PneusSection() {
  const dispatch = useDispatch();
  const pneus = useSelector((state) => state.pneus);

  const [camions, setCamions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formError, setFormError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedPneu, setSelectedPneu] = useState(null);
  const [formData, setFormData] = useState(initialForm);

  const fetchData = async () => {
    try {
      setError("");

      const [pneusResult, camionsResult] = await Promise.all([
        apiRequest("/pneus"),
        apiRequest("/camions"),
      ]);

      dispatch(setPneus(pneusResult.pneus || []));
      setCamions(camionsResult.camion || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openCreateModal = () => {
    setFormError("");
    setSuccess("");
    setSelectedPneu(null);
    setFormData(initialForm);
    setShowModal(true);
  };

  const openEditModal = (pneu) => {
    setFormError("");
    setSuccess("");
    setSelectedPneu(pneu);

    setFormData({
      reference: pneu.reference,
      marque: pneu.marque,
      etat: pneu.etat,
      kilometrageUsure: pneu.kilometrageUsure,
      seuilUsure: pneu.seuilUsure,
      camion:
        typeof pneu.camion === "object"
          ? pneu.camion?._id || ""
          : pneu.camion || "",
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPneu(null);
    setFormData(initialForm);
    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFormError("");
    setSuccess("");

    const body = {
      ...formData,
      kilometrageUsure: Number(formData.kilometrageUsure),
      seuilUsure: Number(formData.seuilUsure),
      camion: formData.camion || null,
    };

    try {
      if (selectedPneu) {
        await apiRequest(`/pneus/${selectedPneu._id}`, {
          method: "PUT",
          body,
        });

        setSuccess("Pneu modifié avec succès !");
      } else {
        await apiRequest("/pneus", {
          method: "POST",
          body,
        });

        setSuccess("Pneu ajouté avec succès !");
      }

      await fetchData();
      closeModal();
    } catch (err) {
      setFormError(err.message);
    }
  };

  const handleDelete = async (pneu) => {
    const confirmed = window.confirm(
      `Voulez-vous supprimer le pneu ${pneu.reference} ?`,
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await apiRequest(`/pneus/${pneu._id}`, {
        method: "DELETE",
      });

      dispatch(supprimerPneu(pneu._id));
      setSuccess("Pneu supprimé avec succès !");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <p>Chargement des pneus...</p>;
  }

  return (
    <div>
      <div className="management-toolbar">
        <div>
          <h2>Gestion des pneus</h2>
          <p>Gérez les pneus et suivez leur niveau d'usure.</p>
        </div>

        <button className="btn btn-primary" onClick={openCreateModal}>
          + Ajouter un pneu
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <PneusTable
        pneus={pneus}
        camions={camions}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      {showModal && (
        <Modal
          title={selectedPneu ? "Modifier le pneu" : "Ajouter un pneu"}
          onClose={closeModal}
        >
          <PneuForm
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={closeModal}
            camions={camions}
            selectedPneu={selectedPneu}
            error={formError}
          />
        </Modal>
      )}
    </div>
  );
}

export default PneusSection;
