function PneuForm({
  formData,
  onChange,
  onSubmit,
  onCancel,
  camions,
  selectedPneu,
  error,
}) {
  return (
    <form onSubmit={onSubmit} className="form-grid">
      {error && <p className="form-error">{error}</p>}

      <label>
        Référence
        <input
          name="reference"
          value={formData.reference}
          onChange={onChange}
          required
        />
      </label>

      <label>
        Marque
        <input
          name="marque"
          value={formData.marque}
          onChange={onChange}
          required
        />
      </label>

      <label>
        État
        <select name="etat" value={formData.etat} onChange={onChange} required>
          <option value="neuf">Neuf</option>
          <option value="bon">Bon</option>
          <option value="use">Usé</option>
          <option value="a_remplacer">À remplacer</option>
        </select>
      </label>

      <label>
        Kilométrage d'usure
        <input
          type="number"
          name="kilometrageUsure"
          min="0"
          value={formData.kilometrageUsure}
          onChange={onChange}
          required
        />
      </label>

      <label>
        Seuil d'usure
        <input
          type="number"
          name="seuilUsure"
          min="1"
          value={formData.seuilUsure}
          onChange={onChange}
          required
        />
      </label>

      <label>
        Camion associé
        <select name="camion" value={formData.camion} onChange={onChange}>
          <option value="">Aucun camion</option>

          {camions.map((camion) => (
            <option key={camion._id} value={camion._id}>
              {camion.matricule}
            </option>
          ))}
        </select>
      </label>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {selectedPneu ? "Enregistrer" : "Ajouter"}
        </button>

        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </form>
  );
}

export default PneuForm;
