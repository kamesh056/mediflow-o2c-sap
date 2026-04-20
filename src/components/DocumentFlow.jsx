// import React from 'react'
export default function DocumentFlow({ state }) {
  const steps = [
    { key: "inquiry", label: "Sales Inquiry", type: "IN", tcode: "VA11", table: "VBAK" },
    { key: "quotation", label: "Quotation", type: "QT", tcode: "VA21", table: "VBAK" },
    { key: "salesOrder", label: "Sales Order", type: "OR", tcode: "VA01", table: "VBAK/VBAP" },
    { key: "delivery", label: "Outbound Delivery", type: "LF", tcode: "VL01N", table: "LIKP/LIPS" },
    { key: "billing", label: "Billing Document", type: "F2", tcode: "VF01", table: "VBRK/VBRP" },
    { key: "payment", label: "Incoming Payment", type: "DZ", tcode: "F-28", table: "BSAD" },
  ];

  return (
    <div className="p-4">
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-1">📋 Document Flow (VBFA)</h3>
        <p className="text-xs text-gray-400 mb-5">
          Equivalent to Shift+F5 in SAP — shows the complete O2C document chain
        </p>
        <div className="relative">
          {steps.map((step, i) => {
            const doc = state[step.key];
            return (
              <div key={step.key} className="flex items-start mb-4">
                <div className="flex flex-col items-center mr-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                      doc ? "bg-green-500" : "bg-gray-300"
                    }`}
                  >
                    {doc ? "✓" : i + 1}
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`w-0.5 h-8 ${doc ? "bg-green-400" : "bg-gray-200"}`}
                    />
                  )}
                </div>
                <div
                  className={`flex-1 rounded-xl p-3 border ${
                    doc
                      ? "border-green-300 bg-green-50"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-sm text-gray-800">
                        {step.label}
                      </div>
                      <div className="text-xs text-gray-400">
                        Type: {step.type} | T-Code: {step.tcode} | Table: {step.table}
                      </div>
                    </div>
                    {doc && (
                      <div className="text-right text-xs">
                        <div className="font-bold text-green-700">{doc.docNumber}</div>
                        <div className="text-gray-400">{doc.date}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}