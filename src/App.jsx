import { useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import ContractsPage from "./pages/ContractsPage.jsx";
import ContractForm from "./components/ContractForm.jsx";
import ContractDetailsPage from "./pages/ContractDetailsPage.jsx";
import { initialContracts } from "./data/mockContracts.js";

function App() {
  const [contracts, setContracts] = useState(initialContracts);
  const navigate = useNavigate();

  const addContract = (contractData) => {
    const newContract = {
      id: Date.now().toString(),
      ...contractData,
    };

    setContracts((currentContracts) => [...currentContracts, newContract]);
    navigate("/contracts");
  };

  const updateContract = (contractId, contractData) => {
    setContracts((currentContracts) =>
      currentContracts.map((contract) =>
        contract.id === contractId ? { ...contract, ...contractData } : contract
      )
    );
    navigate(`/contracts/${contractId}`);
  };

  const deleteContract = (contractId) => {
    setContracts((currentContracts) =>
      currentContracts.filter((contract) => contract.id !== contractId)
    );
    navigate("/contracts");
  };

  const findContractById = (contractId) =>
    contracts.find((contract) => contract.id === contractId);

  return (
    <div className="app">
      <Navbar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/contracts"
            element={<ContractsPage contracts={contracts} />}
          />
          <Route
            path="/contracts/new"
            element={
              <ContractForm
                pageTitle="Добавить договор"
                onSave={addContract}
              />
            }
          />
          <Route
            path="/contracts/:contractId"
            element={
              <ContractDetailsPage
                findContractById={findContractById}
                onDelete={deleteContract}
              />
            }
          />
          <Route
            path="/contracts/:contractId/edit"
            element={
              <ContractForm
                pageTitle="Редактировать договор"
                findContractById={findContractById}
                onSave={updateContract}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
