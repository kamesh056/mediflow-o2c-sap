# 🧾 MediFlow O2C — SAP Order-to-Cash Simulation

A **web-based SAP Order-to-Cash (O2C) simulation application** built with **React and Vite**.

MediFlow O2C provides an interactive representation of the complete **Order-to-Cash business process**, allowing users to move through the major stages of a customer sales cycle:

> **Sales Inquiry → Quotation → Sales Order → Delivery → Billing → Payment**

The application is designed as an educational and demonstration tool for understanding how documents and business states progress through an SAP-style O2C workflow.

---

## 🚀 Project Overview

The **Order-to-Cash (O2C)** process represents the complete business cycle beginning with a customer's requirement and ending with payment collection.

In a typical enterprise/SAP environment, the process connects sales, logistics, inventory, and finance activities.

This project simulates that process through an interactive React interface.

### O2C Process

```text
Customer Requirement
        │
        ▼
┌─────────────────┐
│  Sales Inquiry  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    Quotation    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Sales Order   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     Delivery    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     Billing     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     Payment     │
└─────────────────┘
```

The application maintains the state of each stage and records the generated document numbers in a **Document Flow** view.

---

## ✨ Features

### 📊 Interactive Dashboard

The dashboard provides the starting point for an O2C transaction and allows the user to begin a new cycle or reset the current process.

### 🔎 1. Sales Inquiry

The first stage of the simulated sales process.

Users can enter the inquiry information and submit it to continue to the quotation stage.

Once submitted:

* Inquiry data is stored in application state.
* An inquiry document number is added to the document flow.
* The application automatically moves to the quotation stage.

---

### 📝 2. Quotation

The quotation stage uses the previously created inquiry as its input.

The quotation is stored in application state and its document number is added to the document flow.

The workflow then proceeds to Sales Order.

---

### 🛒 3. Sales Order

The Sales Order stage is created from the quotation.

The application also has access to the current inventory/stock state at this stage.

After submission:

* Sales Order information is stored.
* The Sales Order document number is recorded.
* The workflow advances to Delivery.

---

### 📦 4. Delivery

The Delivery stage represents fulfillment of the Sales Order.

The application uses the selected product and requested quantity from the inquiry.

When delivery is submitted, the corresponding product stock is reduced by the inquiry quantity.

```text
Updated Stock = Previous Stock − Ordered Quantity
```

The delivery document is also added to the document flow.

---

### 🧾 5. Billing

The Billing stage follows Delivery.

After billing is submitted:

* Billing information is stored.
* A billing document number is recorded.
* The application proceeds to Payment.

---

### 💳 6. Payment

Payment represents the final stage of the simulated O2C cycle.

After payment submission, the application changes to the completion screen.

The user is shown:

> 🎉 O2C Cycle Complete!

The application also provides an option to start a new O2C cycle.

---

## 🔗 Document Flow

One of the main features of the application is the **Document Flow**.

Every completed O2C stage contributes its document number to a central document-flow structure.

For example:

```text
Inquiry
   │
   ▼
Quotation
   │
   ▼
Sales Order
   │
   ▼
Delivery
   │
   ▼
Billing
   │
   ▼
Payment
```

This provides traceability across the simulated business transaction.

The React application maintains this flow using its central state.

---

## 🏗️ Application Architecture

The application follows a component-based React architecture.

```text
                         ┌─────────────────┐
                         │      App.jsx    │
                         │  State Manager  │
                         └────────┬────────┘
                                  │
          ┌───────────────────────┼────────────────────────┐
          │                       │                        │
          ▼                       ▼                        ▼
     Navigation              O2C Modules             Document Flow
          │                       │                        │
          ▼                       ▼                        ▼
      Navbar                 Dashboard              DocumentFlow
                              │
                              ├── SalesInquiry
                              │
                              ├── Quotation
                              │
                              ├── SalesOrder
                              │
                              ├── Delivery
                              │
                              ├── Billing
                              │
                              └── Payment
```

The main application component maintains the O2C state and controls which process stage is currently displayed.

---

## 📁 Project Structure

The project follows a modular React structure similar to:

```text
mediflow-o2c-sap/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── SalesInquiry.jsx
│   │   ├── Quotation.jsx
│   │   ├── SalesOrder.jsx
│   │   ├── Delivery.jsx
│   │   ├── Billing.jsx
│   │   ├── Payment.jsx
│   │   └── DocumentFlow.jsx
│   │
│   ├── data/
│   │   └── initialData.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

> The component names above are based on the imports visible in the supplied `App.jsx`.

---

## 🧩 State Management

The application currently uses **React's `useState` hook** for state management.

The main state is initialized from:

```javascript
initialState
```

The application maintains information such as:

* Inquiry
* Quotation
* Sales Order
* Delivery
* Billing
* Payment
* Stock
* Document Flow

The central state is updated as each O2C stage is completed.

For example:

```javascript
setState(s => ({
  ...s,
  quotation,
  documentFlow: [
    ...s.documentFlow,
    {
      step: "Quotation",
      doc: quotation.docNumber
    }
  ]
}));
```

This approach keeps the simulated transaction connected across the different stages.

---

## 🔄 Workflow Logic

The application enforces dependencies between O2C stages.

For example:

```text
Dashboard
   │
   ▼
Inquiry
   │
   ▼
Quotation
   │
   ▼
Sales Order
   │
   ▼
Delivery
   │
   ▼
Billing
   │
   ▼
Payment
   │
   ▼
Complete
```

If a user attempts to access a dependent stage without completing the required previous stage, the application displays an appropriate message.

For example:

```text
Please complete Step 1 (Inquiry) first.
```

Similar dependency checks exist for Sales Order, Delivery, Billing, and Payment.

---

## 🛠️ Technology Stack

### Frontend

* **React 19**
* **React DOM**
* **JavaScript / JSX**

### Build Tool

* **Vite**

### Styling

* **Tailwind CSS**
* CSS

### React Compiler / Transformation

* **SWC through `@vitejs/plugin-react-swc`**

### Code Quality

* **ESLint**
* ESLint React Hooks plugin
* ESLint React Refresh plugin

The supplied package configuration lists React 19.2.4, React DOM 19.2.4, Vite 8.0.4, Tailwind CSS 4.2.2, ESLint 9.39.4, and the React SWC plugin.

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/kamesh056/mediflow-o2c-sap.git
```

### 2. Open the project

```bash
cd mediflow-o2c-sap
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Vite will start the development server and provide a local URL, typically:

```text
http://localhost:5173
```

---

## 📜 Available Scripts

The project provides the following npm scripts:

| Command           | Purpose                            |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Starts the Vite development server |
| `npm run build`   | Creates a production build         |
| `npm run lint`    | Runs ESLint                        |
| `npm run preview` | Previews the production build      |

These scripts are defined in the project's package configuration.

---

## 🏭 Production Build

To generate a production build:

```bash
npm run build
```

The optimized application is generated in:

```text
dist/
```

To locally preview the production build:

```bash
npm run preview
```

---

## 🧪 Linting

Run ESLint with:

```bash
npm run lint
```

The project uses ESLint's modern configuration format and includes:

* JavaScript recommended rules
* React Hooks rules
* React Refresh rules
* Browser globals
* JSX support

---

## 📱 Responsive Interface

The interface uses responsive utility classes and adapts the O2C workflow for different screen sizes.

The main application uses a responsive layout with:

```text
Desktop
┌───────────────────────────────┬──────────────┐
│                               │              │
│       O2C PROCESS             │ Document     │
│                               │ Flow         │
│                               │              │
└───────────────────────────────┴──────────────┘

Mobile
┌───────────────────────────────┐
│       O2C PROCESS             │
├───────────────────────────────┤
│       Document Flow           │
└───────────────────────────────┘
```

---

## 🎯 Educational Purpose

This project can be used to understand the relationship between:

* Sales processes
* Customer orders
* Inventory
* Delivery
* Billing
* Payments
* Business document traceability

It provides a simplified environment for demonstrating how an O2C process can be represented digitally without requiring a live SAP backend.

---

## 🧠 SAP O2C Concept

The application represents the business concept of Order-to-Cash rather than connecting directly to an SAP ERP/S/4HANA system.

Conceptually:

| Application Stage | Business Process                     |
| ----------------- | ------------------------------------ |
| Inquiry           | Customer requirement / sales inquiry |
| Quotation         | Commercial offer                     |
| Sales Order       | Confirmed customer order             |
| Delivery          | Order fulfillment                    |
| Billing           | Customer invoicing                   |
| Payment           | Collection / settlement              |

The application therefore works as an **O2C process simulator**, rather than a replacement for an actual SAP system.

---

## 🔐 Data & Backend

The supplied application code shows a client-side React state model.

There is no evidence in the supplied source of:

* SAP API connectivity
* SAP OData integration
* A backend server
* A database
* Authentication service
* Persistent transaction storage

The transaction state is maintained inside the React application.

Therefore, refreshing the browser or restarting the application should not be treated as equivalent to persistent SAP transaction storage.

---

## 🔁 Resetting a Transaction

The application includes a reset operation that restores the application to its initial state and returns the user to the Dashboard.

This allows users to perform multiple O2C simulations without manually clearing each stage.

---

## 📊 Example O2C Transaction

A typical demonstration can be performed as follows:

### Step 1 — Inquiry

Enter the customer's product requirement.

```text
Customer → Product Requirement
```

### Step 2 — Quotation

Create a quotation based on the inquiry.

```text
Inquiry → Quotation
```

### Step 3 — Sales Order

Convert the quotation into a Sales Order.

```text
Quotation → Sales Order
```

### Step 4 — Delivery

Process delivery for the ordered product.

```text
Sales Order → Delivery
```

Inventory is updated during this stage.

### Step 5 — Billing

Generate the billing document.

```text
Delivery → Billing
```

### Step 6 — Payment

Record the payment and complete the cycle.

```text
Billing → Payment
```

Final result:

```text
🎉 O2C Cycle Complete!
```

The completion screen explicitly indicates that the full simulated O2C document chain has been executed.

---

## 🔮 Future Enhancements

Potential future improvements include:

* SAP S/4HANA integration
* SAP OData API integration
* Backend API
* Database persistence
* User authentication
* Customer master data
* Material master data
* Real-time inventory
* Pricing engine
* Tax calculation
* Credit management
* Delivery tracking
* Invoice generation
* Payment gateway integration
* Transaction history
* Search and filtering
* Exportable O2C reports
* Role-based access control
* Analytics dashboard
* SAP document number integration
* Audit logs

---

## 📌 Current Scope

This project focuses primarily on **simulating the O2C business workflow through a React-based interface**.

It should be considered a learning/demo application rather than a production SAP implementation.

---

## 👨‍💻 Author

**Kamesh Kumar Sahu**

GitHub:

https://github.com/kamesh056

Project:

https://github.com/kamesh056/mediflow-o2c-sap

---

## 📄 License

If this project does not currently contain a license, add an appropriate `LICENSE` file before distributing the project.

---

## ⭐ Acknowledgements

Built using:

* React
* Vite
* Tailwind CSS
* ESLint
* JavaScript

The application structure is based on a modular React component architecture with each major O2C stage represented as a dedicated component.
