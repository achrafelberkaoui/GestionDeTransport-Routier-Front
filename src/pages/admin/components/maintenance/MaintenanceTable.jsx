function MaintenanceTable({ maintenances }) {
  if (maintenances.length === 0) {
    return <p>Aucune règle enregistrée pour ce camion.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Seuil (km)</th>
            <th>Dernière maintenance (km)</th>
            <th>Alerte</th>
            <th>Statut</th>
          </tr>
        </thead>

        <tbody>
          {maintenances.map((maintenance) => (
            <tr key={maintenance._id}>
              <td>{maintenance.type}</td>
              <td>{maintenance.seuilKilometrage}</td>
              <td>{maintenance.kilometrageDerniereMaintenance}</td>
              <td>{maintenance.alerte ? "Oui" : "Non"}</td>
              <td>{maintenance.statut}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MaintenanceTable;
