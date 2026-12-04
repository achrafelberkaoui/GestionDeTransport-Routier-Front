function AlertesTable({ alertes }) {
  if (alertes.length === 0) {
    return <p>Aucune alerte de maintenance enregistrée.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Seuil (km)</th>
            <th>Dernière maintenance (km)</th>
            <th>Statut</th>
          </tr>
        </thead>

        <tbody>
          {alertes.map((maintenance) => (
            <tr key={maintenance._id}>
              <td>{maintenance.type}</td>
              <td>{maintenance.seuilKilometrage}</td>
              <td>{maintenance.kilometrageDerniereMaintenance}</td>
              <td>
                <span className="status-badge status-danger">Alerte</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AlertesTable;
