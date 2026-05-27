import { Link, useParams } from "react-router-dom";
import { getStatusClass } from "../utils/statusClass.js";

function ContractDetailsPage({ findContractById, onDelete }) {
  const { contractId } = useParams();
  const contract = findContractById(contractId);

  if (!contract) {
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

  return (
    <section className="content-panel details-panel">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Карточка договора</p>
          <h1>{contract.title}</h1>
        </div>
        <span className={getStatusClass(contract.status)}>{contract.status}</span>
      </div>

      <dl className="details-grid">
        <div>
          <dt>Название</dt>
          <dd>{contract.title}</dd>
        </div>
        <div>
          <dt>Тип</dt>
          <dd>{contract.type}</dd>
        </div>
        <div>
          <dt>Дата начала</dt>
          <dd>{contract.startDate}</dd>
        </div>
        <div>
          <dt>Дата окончания</dt>
          <dd>{contract.endDate}</dd>
        </div>
        <div>
          <dt>Статус</dt>
          <dd>{contract.status}</dd>
        </div>
      </dl>

      <div className="form-actions">
        <Link to={`/contracts/${contract.id}/edit`} className="button">
          Редактировать
        </Link>
        <button
          type="button"
          className="button button--danger"
          onClick={() => onDelete(contract.id)}
        >
          Удалить
        </button>
        <Link to="/contracts" className="button button--secondary">
          Назад
        </Link>
      </div>
    </section>
  );
}

export default ContractDetailsPage;
