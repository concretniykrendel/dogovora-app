import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

const emptyContract = {
  title: "",
  type: "",
  startDate: "",
  endDate: "",
  status: "Черновик",
};

function ContractForm({ pageTitle, findContractById, onSave }) {
  const { contractId } = useParams();

  const selectedContract = useMemo(() => {
    if (!contractId || !findContractById) {
      return null;
    }

    return findContractById(contractId);
  }, [contractId, findContractById]);

  const [formData, setFormData] = useState(selectedContract || emptyContract);

  if (contractId && !selectedContract) {
    return (
      <section className="content-panel">
        <h1>Договор не найден</h1>
        <p>Возможно, этот договор был удален.</p>
        <Link to="/contracts" className="button button--secondary">
          Вернуться к договорам
        </Link>
      </section>
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (contractId) {
      onSave(contractId, formData);
      return;
    }

    onSave(formData);
  };

  return (
    <section className="content-panel form-panel">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Форма договора</p>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <form className="contract-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Название</span>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Название договора"
            required
          />
        </label>

        <label className="field">
          <span>Тип</span>
          <input
            name="type"
            value={formData.type}
            onChange={handleChange}
            placeholder="Аренда, услуги, NDA"
            required
          />
        </label>

        <div className="form-grid">
          <label className="field">
            <span>Дата начала</span>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span>Дата окончания</span>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <label className="field">
          <span>Статус</span>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Черновик">Черновик</option>
            <option value="В ожидании">В ожидании</option>
            <option value="Действующий">Действующий</option>
            <option value="Истек">Истек</option>
          </select>
        </label>

        <div className="form-actions">
          <button className="button" type="submit">
            Сохранить
          </button>
          <Link to="/contracts" className="button button--secondary">
            Отмена
          </Link>
        </div>
      </form>
    </section>
  );
}

export default ContractForm;
