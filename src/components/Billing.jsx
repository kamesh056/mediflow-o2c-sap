// import React from 'react'
export default function Billing({ delivery, onSubmit }) {
  const quotation = delivery.salesOrder.quotation;
  const tax = quotation.totalValue * 0.18;
  const grandTotal = quotation.totalValue + tax;

  const handleCreate = () => {
    const billing = {
      docNumber: "BILL-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      dueDate: new Date(Date.now() + 30 * 86400000).toLocaleDateString("en-IN"),
      delivery,
      netValue: quotation.totalValue,
      gst: tax,
      grandTotal,
      status: "Open (AR)",
      sapTables: "VBRK (header), VBRP (items), BKPF/BSEG/BSID (accounting)",
    };
    onSubmit(billing);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs font-bold">
            SAP T-Code: VF01
          </span>
          <h2 className="text-xl font-bold text-gray-800">Step 5 — Billing Document</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Billing creates Invoice (type F2) referencing delivery.
          SAP auto-posts accounting: <strong>Dr Customer AR / Cr Revenue</strong>.
          Open item created in <strong>BSID</strong>. Revenue account from{" "}
          <strong>VKOA</strong> (config).
        </p>
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
          <div className="text-center mb-4">
            <div className="text-lg font-bold text-gray-800">🧾 TAX INVOICE</div>
            <div className="text-xs text-gray-500">
              Kamesh Pharma Pvt. Ltd. | GSTIN: 23AAACP1234A1Z5
            </div>
          </div>
          <div className="text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-500">Bill To:</span>
              <strong>{quotation.inquiry.customer.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Product:</span>
              <strong>{quotation.inquiry.product.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Qty × Rate:</span>
              <strong>
                {quotation.inquiry.quantity} × ₹{quotation.unitPrice.toFixed(2)}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Net Value:</span>
              <strong>₹{quotation.totalValue.toLocaleString()}</strong>
            </div>
            <div className="flex justify-between text-blue-600">
              <span>GST @18%:</span>
              <strong>₹{tax.toFixed(2)}</strong>
            </div>
            <div className="flex justify-between border-t pt-2 font-bold text-lg text-green-700">
              <span>Grand Total:</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>Due Date:</span>
              <span>
                {new Date(Date.now() + 30 * 86400000).toLocaleDateString("en-IN")}
              </span>
            </div>
          </div>
        </div>
        <div className="bg-teal-50 border border-teal-200 rounded-lg p-3 text-xs text-teal-800 mb-6">
          <strong>Auto Accounting Entry:</strong><br />
          Dr Customer Account (AR/BSID): ₹{grandTotal.toFixed(2)}<br />
          Cr Revenue Account (VKOA config): ₹{quotation.totalValue.toLocaleString()}<br />
          Cr GST Payable: ₹{tax.toFixed(2)}
        </div>
        <button
          onClick={handleCreate}
          className="w-full bg-teal-600 text-white py-3 rounded-xl hover:bg-teal-700 font-semibold"
        >
          Release Billing Document to Accounting →
        </button>
      </div>
    </div>
  );
}