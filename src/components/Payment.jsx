// import React from 'react'
export default function Payment({ billing, onSubmit }) {
  const handleRecord = () => {
    const payment = {
      docNumber: "PAY-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      amount: billing.grandTotal,
      method: "NEFT",
      status: "Cleared",
      sapTables: "F-28 → BSID cleared to BSAD",
    };
    onSubmit(payment);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
            SAP T-Code: F-28
          </span>
          <h2 className="text-xl font-bold text-gray-800">Step 6 — Customer Payment</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Customer pays ₹{billing.grandTotal.toFixed(2)} via NEFT. Incoming payment
          posted using F-28. SAP clears the customer open item from{" "}
          <strong>BSID → BSAD</strong>. O2C cycle is now complete. Full document
          chain traceable via <strong>VBFA</strong>.
        </p>
        <div className="bg-green-50 border border-green-300 rounded-xl p-5 mb-6">
          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">Customer:</span>
              <strong>
                {billing.delivery.salesOrder.quotation.inquiry.customer.name}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Invoice No:</span>
              <strong>{billing.docNumber}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Payment Mode:</span>
              <strong>NEFT Transfer</strong>
            </div>
            <div className="flex justify-between font-bold text-green-700 border-t pt-2">
              <span>Amount Received:</span>
              <span>₹{billing.grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 border rounded-lg p-3 text-xs text-gray-600 mb-6">
          <strong>Clearing Entry (F-28):</strong><br />
          Dr Customer Account (AR): ₹{billing.grandTotal.toFixed(2)} [BSID → BSAD]<br />
          Cr Bank Account: ₹{billing.grandTotal.toFixed(2)}<br />
          → Open Item Cleared. O2C Complete ✅
        </div>
        <button
          onClick={handleRecord}
          className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 font-semibold"
        >
          Record Payment & Complete O2C ✅
        </button>
      </div>
    </div>
  );
}