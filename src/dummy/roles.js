export const dummyRoles = [
  {
    id: 1,
    role: "Operator",
    permissions: "sales.create, sales.edit",
    created: "2026-03-09"
  },
  {
    id: 2,
    role: "admin",
    permissions:
      "users.view, users.create, users.edit, users.delete, stations.view, stations.create, stations.edit, stations.delete, sales.view, sales.create, sales.edit, sales.delete, analytics.view, analytics.create, analytics.edit, analytics.delete, roles.view, roles.create, roles.edit, roles.delete",
    created: "2026-03-09"
  },
  {
    id: 3,
    role: "Station Manager",
    permissions: "analytics.view, analytics.create, analytics.edit, analytics.delete",
    created: "2026-03-09"
  }
];