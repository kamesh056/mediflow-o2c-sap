// import React from 'react'
export default function Dashboard({ state, onStart, onReset }) {
  const completedSteps = [
    state.inquiry, state.quotation, state.salesOrder,
    state.delivery, state.billing, state.payment
  ].filter(Boolean).length;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8 mb-6 border-l-4 border-blue-600">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome to Kamesh O2C Portal
        </h2>
        <p className="text-gray-500 text-sm mb-4">
          This system simulates the SAP SD Order-to-Cash business process.
          Each step mirrors real SAP transactions: VA11 → VA21 → VA01 → VL01N → VF01 → F-28.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {[
            { label: "Sales Inquiry", sap: "T-Code: VA11", done: !!state.inquiry },
            { label: "Quotation", sap: "T-Code: VA21", done: !!state.quotation },
            { label: "Sales Order", sap: "T-Code: VA01", done: !!state.salesOrder },
            { label: "Delivery", sap: "T-Code: VL01N", done: !!state.delivery },
            { label: "Billing", sap: "T-Code: VF01", done: !!state.billing },
            { label: "Payment", sap: "T-Code: F-28", done: !!state.payment },
          ].map(({ label, sap, done }) => (
            <div
              key={label}
              className={`rounded-xl p-4 border-2 ${
                done ? "border-green-400 bg-green-50" : "border-gray-200 bg-gray-50"
              }`}
            >
              <div className="text-2xl mb-1">{done ? "✅" : "⏳"}</div>
              <div className="font-semibold text-sm text-gray-700">{label}</div>
              <div className="text-xs text-gray-400">{sap}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <button
            onClick={onStart}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium"
          >
            {completedSteps === 0 ? "▶ Start O2C Process" : "▶ Continue Process"}
          </button>
          {completedSteps > 0 && (
            <button
              onClick={onReset}
              className="border border-gray-300 text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100"
            >
              🔄 Reset
            </button>
          )}
        </div>
      </div>
      {completedSteps === 6 && (
        <div className="bg-green-100 border border-green-400 rounded-xl p-6 text-center">
          <div className="text-4xl mb-2">🎉</div>
          <h3 className="text-xl font-bold text-green-800">O2C Cycle Complete!</h3>
          <p className="text-green-700 text-sm mt-1">
            Full document chain completed. VBAK → VBAP → LIKP → VBRK → BSID (simulated).
          </p>
        </div>
      )}
    </div>
  );
}