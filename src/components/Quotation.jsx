// import React from 'react'
export default function Quotation({ inquiry, onSubmit }) {
  const validityDays = 30;
  const discount = 5;
  const discountedPrice = inquiry.product.price * (1 - discount / 100);
  const totalValue = discountedPrice * inquiry.quantity;

  const handleApprove = () => {
    const quotation = {
      docNumber: "QT-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      validityDate: new Date(Date.now() + validityDays * 86400000).toLocaleDateString("en-IN"),
      inquiry,
      discountPercent: discount,
      unitPrice: discountedPrice,
      totalValue,
      status: "Sent to Customer",
      sapTable: "VBAK (Type: QT - Quotation)",
    };
    onSubmit(quotation);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
            SAP T-Code: VA21
          </span>
          <h2 className="text-xl font-bold text-gray-800">Step 2 — Quotation</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Sales team creates a quotation with 5% discount valid for {validityDays} days.
          Stored in <strong>VBAK/VBAP</strong> with reference to Inquiry via{" "}
          <strong>VBFA</strong> (Document Flow).
        </p>
        <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm mb-6">
          <div className="flex justify-between">
            <span className="text-gray-500">Customer:</span>
            <strong>{inquiry.customer.name}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Product:</span>
            <strong>{inquiry.product.name}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Quantity:</span>
            <strong>{inquiry.quantity} Boxes</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Original Price:</span>
            <strong>₹{inquiry.product.price}/Box</strong>
          </div>
          <div className="flex justify-between text-green-600">
            <span>Discount Applied:</span>
            <strong>{discount}%</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Quoted Price:</span>
            <strong>₹{discountedPrice.toFixed(2)}/Box</strong>
          </div>
          <div className="flex justify-between border-t pt-2 font-bold text-blue-700">
            <span>Total Quotation Value:</span>
            <span>₹{totalValue.toLocaleString()}</span>
          </div>
        </div>
        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 text-xs text-yellow-800 mb-6">
          ⚠️ Credit Check: Outstanding ₹{inquiry.customer.outstanding.toLocaleString()} |
          Limit ₹{inquiry.customer.creditLimit.toLocaleString()} |
          This Order: ₹{totalValue.toLocaleString()} |{" "}
          {inquiry.customer.outstanding + totalValue > inquiry.customer.creditLimit
            ? "❌ CREDIT LIMIT WILL BE EXCEEDED!"
            : "✅ Credit OK"}
        </div>
        <button
          onClick={handleApprove}
          className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 font-semibold"
        >
          Approve & Send Quotation →
        </button>
      </div>
    </div>
  );
}