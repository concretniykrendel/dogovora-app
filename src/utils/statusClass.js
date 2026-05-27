const statusClassMap = {
  "Действующий": "status--active",
  "В ожидании": "status--pending",
  "Истек": "status--expired",
  "Черновик": "status--draft",
};

export function getStatusClass(status) {
  return `status ${statusClassMap[status] || "status--draft"}`;
}
