export const products = [
  { id: "MED001", name: "Paracetamol 500mg", price: 850, stock: 500, unit: "Box" },
  { id: "MED002", name: "Amoxicillin 250mg", price: 1200, stock: 300, unit: "Box" },
  { id: "MED003", name: "Ibuprofen 400mg", price: 650, stock: 200, unit: "Box" },
  { id: "MED004", name: "Cetirizine 10mg", price: 420, stock: 400, unit: "Box" },
];

export const customers = [
  { id: "CUST001", name: "Apollo Hospitals", creditLimit: 500000, outstanding: 120000 },
  { id: "CUST002", name: "Fortis Healthcare", creditLimit: 800000, outstanding: 780000 },
  { id: "CUST003", name: "Max Super Speciality", creditLimit: 600000, outstanding: 50000 },
];

export const initialState = {
  inquiry: null,
  quotation: null,
  salesOrder: null,
  delivery: null,
  billing: null,
  payment: null,
  documentFlow: [],
  stock: {
    MED001: 500,
    MED002: 300,
    MED003: 200,
    MED004: 400,
  },
};