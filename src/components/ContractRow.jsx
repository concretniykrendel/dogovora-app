import { Link } from "react-router-dom";
import { getStatusClass } from "../utils/statusClass.js";

function ContractRow({ contract }) {
  return (
    <tr>
      <td data-label="Название">
        <Link to={`/contracts/${contract.id}`} className="table-link">
          {contract.title}
        </Link>
      </td>
      <td data-label="Тип">{contract.type}</td>
      <td data-label="Статус">
        <span className={getStatusClass(contract.status)}>{contract.status}</span>
      </td>
      <td data-label="Дата окончания">{contract.endDate}</td>
    </tr>
  );
}

export default ContractRow;
