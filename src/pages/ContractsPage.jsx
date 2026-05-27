import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ContractTable from "../components/ContractTable.jsx";
import FilterSelect from "../components/FilterSelect.jsx";
import SearchBar from "../components/SearchBar.jsx";

function ContractsPage({ contracts }) {
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("Все");

  const filteredContracts = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return contracts.filter((contract) => {
      const matchesTitle = contract.title
        .toLowerCase()
        .includes(normalizedSearch);
      const matchesStatus =
        statusFilter === "Все" || contract.status === statusFilter;

      return matchesTitle && matchesStatus;
    });
  }, [contracts, searchText, statusFilter]);

  return (
    <section className="content-panel">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Реестр договоров</p>
          <h1>Договоры</h1>
        </div>
        <Link to="/contracts/new" className="button">
          Добавить договор
        </Link>
      </div>

      <div className="toolbar">
        <SearchBar value={searchText} onChange={setSearchText} />
        <FilterSelect value={statusFilter} onChange={setStatusFilter} />
      </div>

      <ContractTable contracts={filteredContracts} />
    </section>
  );
}

export default ContractsPage;
