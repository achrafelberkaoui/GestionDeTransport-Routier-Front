import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { apiRequest } from "../../../../services/api";
import {
  setMaintenances,
  ajouterMaintenance,
} from "../../../../features/maintenance/maintenanceSlice";

import Modal from "../../../../components/common/Modal";
import MaintenanceForm from "./MaintenanceForm";
import MaintenanceTable from "./MaintenanceTable";
import AlertesTable from "./AlertesTable";

const initialForm = {
  type: "vidange",
  seuilKilometrage: 10000,
  kilometrageDerniereMaintenance: 0,
};

function MaintenanceSection() {
  const dispatch = useDispatch();

  const maintenances = useSelector((state) => state.maintenance.maintenances);

  const [camions, setCamions] = useState([]);
  const [selectedCamion, setSelectedCamion] = useState("");

  const [formData, setFormData] = useState(initialForm);

  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);

  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  const [showModal, setShowModal] = useState(false);

  const fetchCamions = async () => {
    try {
      setError("");

      const result = await apiRequest("/camions");
      const liste = result.camion || [];

      setCamions(liste);

      if (liste.length > 0) {
        setSelectedCamion((previous) => previous || liste[0]._id);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchMaintenances = async (camionId) => {
    if (!camionId) {
      dispatch(setMaintenances([]));
      return;
    }

    const result = await apiRequest(`/maintenances/camion/${camionId}`);

    dispatch(setMaintenances(result.data || []));
  };

  useEffect(() => {
    fetchCamions();
  }, []);

  useEffect(() => {
    const loadMaintenances = async () => {
      try {
        setError("");

        if (selectedCamion) {
          await fetchMaintenances(selectedCamion);
        } else {
          dispatch(setMaintenances([]));
        }
      } catch (err) {
        setError(err.message);
      }
    };

    loadMaintenances();
  }, [selectedCamion]);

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
    setFormData(initialForm);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData(initialForm);
    setFormError("");
  };

  const handleCreate = async (event) => {
    event.preventDefault();

    setFormError("");
    setSuccess("");

    if (!selectedCamion) {
      setFormError("Veuillez sélectionner un camion.");
      return;
    }

    const body = {
      camion: selectedCamion,
      type: formData.type,
      seuilKilometrage: Number(formData.seuilKilometrage),
      kilometrageDerniereMaintenance: Number(
        formData.kilometrageDerniereMaintenance,
      ),
    };

    try {
      const result = await apiRequest("/maintenances", {
        method: "POST",
        body,
      });

      dispatch(ajouterMaintenance(result.data));

      await fetchMaintenances(selectedCamion);

      closeModal();
      setSuccess("Règle de maintenance créée avec succès !");
    } catch (err) {
      setFormError(err.message);
    }
  };

  const handleVerify = async () => {
    if (!selectedCamion) {
      setError("Veuillez sélectionner un camion.");
      return;
    }

    setError("");
    setSuccess("");

    try {
      setChecking(true);

      await apiRequest(`/maintenances/camion/${selectedCamion}/verifier`, {
        method: "POST",
      });

      await fetchMaintenances(selectedCamion);

      setSuccess("Vérification de maintenance terminée.");
    } catch (err) {
      setError(err.message);
    } finally {
      setChecking(false);
    }
  };

  const alertes = maintenances.filter(
    (maintenance) =>
      maintenance.alerte === true && maintenance.statut === "a_faire",
  );

  if (loading) {
    return <p>Chargement des camions...</p>;
  }

  return (
    <div>
      <div className="management-toolbar">
        <div>
          <h2>Règles et alertes de maintenance</h2>
          <p>
            Configurez les seuils et surveillez les maintenances des camions.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={openCreateModal}
          disabled={!selectedCamion}
        >
          + Créer une règle
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {camions.length === 0 ? (
        <p>Aucun camion disponible. Ajoutez d'abord un camion.</p>
      ) : (
        <>
          {/* Sélection du camion */}
          <section className="dashboard-panel">
            <h3>Sélectionner un camion</h3>

            <label>
              Camion
              <select
                value={selectedCamion}
                onChange={(event) => setSelectedCamion(event.target.value)}
              >
                {camions.map((camion) => (
                  <option key={camion._id} value={camion._id}>
                    {camion.matricule} - {camion.marque}
                  </option>
                ))}
              </select>
            </label>
          </section>

          <section className="dashboard-panel">
            <div className="management-toolbar">
              <div>
                <h3>Alertes de maintenance</h3>
                <p>{alertes.length} alerte(s) à traiter pour ce camion.</p>
              </div>

              <button
                className="btn btn-primary"
                onClick={handleVerify}
                disabled={checking}
              >
                {checking ? "Vérification..." : "Vérifier maintenant"}
              </button>
            </div>

            <AlertesTable alertes={alertes} />
          </section>

          <section className="dashboard-panel">
            <h3>Toutes les règles de maintenance</h3>

            <MaintenanceTable maintenances={maintenances} />
          </section>
        </>
      )}

      {showModal && (
        <Modal title="Créer une règle de maintenance" onClose={closeModal}>
          <MaintenanceForm
            formData={formData}
            onChange={handleChange}
            onSubmit={handleCreate}
            onCancel={closeModal}
            error={formError}
          />
        </Modal>
      )}
    </div>
  );
}

export default MaintenanceSection;
