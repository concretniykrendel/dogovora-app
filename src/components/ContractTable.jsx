import ContractRow from "./ContractRow.jsx";

function ContractTable({ contracts }) {
  if (contracts.length === 0) {
    return (
      <div className="empty-state">
        <h2>Договоры не найдены</h2>
        <p>Попробуйте изменить текст поиска или фильтр по статусу.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="contracts-table">
        <thead>
          <tr>
            <th>Название</th>
            <th>Тип</th>
            <th>Статус</th>
            <th>Дата окончания</th>
          </tr>
        </thead>
        <tbody>
          {contracts.map((contract) => (
            <ContractRow key={contract.id} contract={contract} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ContractTable;
