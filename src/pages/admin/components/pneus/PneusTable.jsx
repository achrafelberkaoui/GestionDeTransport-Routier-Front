function PneusTable({ pneus, camions, onEdit, onDelete }) {
  const getCamionLabel = (pneu) => {
    if (!pneu.camion) return "Non affecté";

    if (typeof pneu.camion === "object") {
      return pneu.camion.matricule || "Camion";
    }

    return (
      camions.find((camion) => camion._id === pneu.camion)?.matricule ||
      "Camion"
    );
  };

  if (pneus.length === 0) {
    return <p>Aucun pneu enregistré.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Référence</th>
            <th>Marque</th>
            <th>État</th>
            <th>Usure (km)</th>
            <th>Seuil (km)</th>
            <th>Camion</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {pneus.map((pneu) => (
            <tr key={pneu._id}>
              <td>{pneu.reference}</td>
              <td>{pneu.marque}</td>
              <td>{pneu.etat}</td>
              <td>{pneu.kilometrageUsure}</td>
              <td>{pneu.seuilUsure}</td>
              <td>{getCamionLabel(pneu)}</td>

              <td>
                <button
                  className="btn btn-secondary"
                  onClick={() => onEdit(pneu)}
                >
                  Modifier
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => onDelete(pneu)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PneusTable;
