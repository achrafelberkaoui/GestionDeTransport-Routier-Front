function MaintenanceForm({ formData, onChange, onSubmit, onCancel, error }) {
  return (
    <form onSubmit={onSubmit} className="form-grid">
      {error && <p className="form-error">{error}</p>}

      <label>
        Type de maintenance
        <select name="type" value={formData.type} onChange={onChange} required>
          <option value="pneus">Pneus</option>
          <option value="vidange">Vidange</option>
          <option value="revision">Révision</option>
        </select>
      </label>

      <label>
        Seuil kilométrique
        <input
          type="number"
          name="seuilKilometrage"
          min="1"
          value={formData.seuilKilometrage}
          onChange={onChange}
          required
        />
      </label>

      <label>
        Kilométrage de la dernière maintenance
        <input
          type="number"
          name="kilometrageDerniereMaintenance"
          min="0"
          value={formData.kilometrageDerniereMaintenance}
          onChange={onChange}
          required
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Créer la règle
        </button>

        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </form>
  );
}

export default MaintenanceForm;
