// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

import { useState } from "react";
import { initialState } from "./data/initialData";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import SalesInquiry from "./components/SalesInquiry";
import Quotation from "./components/Quotation";
import SalesOrder from "./components/SalesOrder";
import Delivery from "./components/Delivery";
import Billing from "./components/Billing";
import Payment from "./components/Payment";
import DocumentFlow from "./components/DocumentFlow";

export default function App() {
  const [state, setState] = useState(initialState);
  const [view, setView] = useState("dashboard");

  const currentStepIndex = ["inquiry", "quotation", "salesorder", "delivery", "billing", "payment"].indexOf(view);

  const handleInquirySubmit = (inquiry) => {
    setState(s => ({
      ...s,
      inquiry,
      documentFlow: [...s.documentFlow, { step: "Inquiry", doc: inquiry.docNumber }]
    }));
    setView("quotation");
  };

  const handleQuotationSubmit = (quotation) => {
    setState(s => ({
      ...s,
      quotation,
      documentFlow: [...s.documentFlow, { step: "Quotation", doc: quotation.docNumber }]
    }));
    setView("salesorder");
  };

  const handleSalesOrderSubmit = (salesOrder) => {
    setState(s => ({
      ...s,
      salesOrder,
      documentFlow: [...s.documentFlow, { step: "Sales Order", doc: salesOrder.docNumber }]
    }));
    setView("delivery");
  };

  const handleDeliverySubmit = (delivery) => {
    const productId = state.inquiry.product.id;
    setState(s => ({
      ...s,
      delivery,
      stock: { ...s.stock, [productId]: s.stock[productId] - s.inquiry.quantity },
      documentFlow: [...s.documentFlow, { step: "Delivery", doc: delivery.docNumber }]
    }));
    setView("billing");
  };

  const handleBillingSubmit = (billing) => {
    setState(s => ({
      ...s,
      billing,
      documentFlow: [...s.documentFlow, { step: "Billing", doc: billing.docNumber }]
    }));
    setView("payment");
  };

  const handlePaymentSubmit = (payment) => {
    setState(s => ({
      ...s,
      payment,
      documentFlow: [...s.documentFlow, { step: "Payment", doc: payment.docNumber }]
    }));
    setView("complete");
  };

  const handleReset = () => {
    setState(initialState);
    setView("dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar currentStep={Math.max(currentStepIndex, 0)} />
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-2 p-4 overflow-x-auto">
          {[
            ["dashboard", "🏠 Dashboard"],
            ["inquiry", "1. Inquiry"],
            ["quotation", "2. Quotation"],
            ["salesorder", "3. Sales Order"],
            ["delivery", "4. Delivery"],
            ["billing", "5. Billing"],
            ["payment", "6. Payment"],
          ].map(([v, label]) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                view === v
                  ? "bg-blue-600 text-white shadow"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 px-4">
          <div className="lg:col-span-2">
            {view === "dashboard" && (
              <Dashboard state={state} onStart={() => setView("inquiry")} onReset={handleReset} />
            )}
            {view === "inquiry" && (
              <SalesInquiry onSubmit={handleInquirySubmit} />
            )}
            {view === "quotation" && state.inquiry && (
              <Quotation inquiry={state.inquiry} onSubmit={handleQuotationSubmit} />
            )}
            {view === "quotation" && !state.inquiry && (
              <div className="p-8 text-center text-gray-500">Please complete Step 1 (Inquiry) first.</div>
            )}
            {view === "salesorder" && state.quotation && (
              <SalesOrder quotation={state.quotation} stock={state.stock} onSubmit={handleSalesOrderSubmit} />
            )}
            {view === "salesorder" && !state.quotation && (
              <div className="p-8 text-center text-gray-500">Please complete Quotation first.</div>
            )}
            {view === "delivery" && state.salesOrder && (
              <Delivery salesOrder={state.salesOrder} onSubmit={handleDeliverySubmit} />
            )}
            {view === "delivery" && !state.salesOrder && (
              <div className="p-8 text-center text-gray-500">Please complete Sales Order first.</div>
            )}
            {view === "billing" && state.delivery && (
              <Billing delivery={state.delivery} onSubmit={handleBillingSubmit} />
            )}
            {view === "billing" && !state.delivery && (
              <div className="p-8 text-center text-gray-500">Please complete Delivery first.</div>
            )}
            {view === "payment" && state.billing && (
              <Payment billing={state.billing} onSubmit={handlePaymentSubmit} />
            )}
            {view === "payment" && !state.billing && (
              <div className="p-8 text-center text-gray-500">Please complete Billing first.</div>
            )}
            {view === "complete" && (
              <div className="max-w-2xl mx-auto p-6">
                <div className="bg-green-50 border-2 border-green-400 rounded-2xl p-8 text-center">
                  <div className="text-5xl mb-3">🎉</div>
                  <h2 className="text-2xl font-bold text-green-800 mb-2">O2C Cycle Complete!</h2>
                  <p className="text-green-700 text-sm">
                    Full SAP O2C document chain executed successfully.
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
                  >
                    Start New O2C Cycle
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="lg:col-span-1">
            <DocumentFlow state={state} />
          </div>
        </div>
      </div>
    </div>
  );
}