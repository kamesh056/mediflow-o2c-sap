// export default function Quotation({ inquiry, onSubmit }) {
//   const validityDays = 30;
//   const discount = 5;
//   const discountedPrice = inquiry.product.price * (1 - discount / 100);
//   const totalValue = discountedPrice * inquiry.quantity;

//   const handleApprove = () => {
//     const quotation = {
//       docNumber: "QT-" + Math.floor(Math.random() * 90000 + 10000),
//       date: new Date().toLocaleDateString("en-IN"),
//       validityDate: new Date(Date.now() + validityDays * 86400000).toLocaleDateString("en-IN"),
//       inquiry,
//       discountPercent: discount,
//       unitPrice: discountedPrice,
//       totalValue,
//       status: "Sent to Customer",
//       sapTable: "VBAK (Type: QT - Quotation)",
//     };
//     onSubmit(quotation);
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-6">
//       <div className="bg-white rounded-2xl shadow-md p-8">
//         <div className="flex items-center gap-3 mb-6">
//           <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
//             SAP T-Code: VA21
//           </span>
//           <h2 className="text-xl font-bold text-gray-800">Step 2 — Quotation</h2>
//         </div>
//         <p className="text-sm text-gray-500 mb-4">
//           Sales team creates a quotation with 5% discount valid for {validityDays} days.
//           Stored in <strong>VBAK/VBAP</strong> with reference to Inquiry via{" "}
//           <strong>VBFA</strong> (Document Flow).
//         </p>
//         <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm mb-6">
//           <div className="flex justify-between">
//             <span className="text-gray-500">Customer:</span>
//             <strong>{inquiry.customer.name}</strong>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-500">Product:</span>
//             <strong>{inquiry.product.name}</strong>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-500">Quantity:</span>
//             <strong>{inquiry.quantity} Boxes</strong>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-500">Original Price:</span>
//             <strong>₹{inquiry.product.price}/Box</strong>
//           </div>
//           <div className="flex justify-between text-green-600">
//             <span>Discount Applied:</span>
//             <strong>{discount}%</strong>
//           </div>
//           <div className="flex justify-between">
//             <span className="text-gray-500">Quoted Price:</span>
//             <strong>₹{discountedPrice.toFixed(2)}/Box</strong>
//           </div>
//           <div className="flex justify-between border-t pt-2 font-bold text-blue-700">
//             <span>Total Quotation Value:</span>
//             <span>₹{totalValue.toLocaleString()}</span>
//           </div>
//         </div>
//         <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 text-xs text-yellow-800 mb-6">
//           ⚠️ Credit Check: Outstanding ₹{inquiry.customer.outstanding.toLocaleString()} |
//           Limit ₹{inquiry.customer.creditLimit.toLocaleString()} |
//           This Order: ₹{totalValue.toLocaleString()} |{" "}
//           {inquiry.customer.outstanding + totalValue > inquiry.customer.creditLimit
//             ? "❌ CREDIT LIMIT WILL BE EXCEEDED!"
//             : "✅ Credit OK"}
//         </div>
//         <button
//           onClick={handleApprove}
//           className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 font-semibold"
//         >
//           Approve & Send Quotation →
//         </button>
//       </div>
//     </div>
//   );
// }
// import React from 'react'
export default function SalesOrder({ quotation, stock, onSubmit }) {
  const product = quotation.inquiry.product;
  const qty = quotation.inquiry.quantity;
  const availableStock = stock[product.id];
  const atpOk = availableStock >= qty;
  const customer = quotation.inquiry.customer;
  const creditOk = customer.outstanding + quotation.totalValue <= customer.creditLimit;

  const handleConfirm = () => {
    if (!atpOk) {
      alert(`ATP Check Failed! Available: ${availableStock}, Required: ${qty}`);
      return;
    }
    const salesOrder = {
      docNumber: "SO-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      deliveryDate: new Date(Date.now() + 3 * 86400000).toLocaleDateString("en-IN"),
      quotation,
      status: creditOk ? "Open" : "Credit Block",
      creditBlocked: !creditOk,
      sapTables: "VBAK, VBAP, VBEP (Schedule Lines)",
    };
    onSubmit(salesOrder);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
            SAP T-Code: VA01
          </span>
          <h2 className="text-xl font-bold text-gray-800">Step 3 — Sales Order</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Customer confirms the quotation. SAP runs <strong>ATP Check</strong> (availability)
          and <strong>Credit Limit Check</strong> before saving the Sales Order (type OR).
        </p>
        <div className="space-y-3 mb-6">
          <div
            className={`rounded-xl p-4 border-2 ${
              atpOk ? "border-green-400 bg-green-50" : "border-red-400 bg-red-50"
            }`}
          >
            <div className="font-semibold text-sm mb-1">
              {atpOk ? "✅" : "❌"} ATP Check (Availability-to-Promise)
            </div>
            <div className="text-xs text-gray-600">
              Required: <strong>{qty} boxes</strong> | Available Stock (MARD):{" "}
              <strong>{availableStock} boxes</strong> | Result:{" "}
              <strong>{atpOk ? "CONFIRMED" : "FAILED — Insufficient Stock"}</strong>
            </div>
          </div>
          <div
            className={`rounded-xl p-4 border-2 ${
              creditOk ? "border-green-400 bg-green-50" : "border-orange-400 bg-orange-50"
            }`}
          >
            <div className="font-semibold text-sm mb-1">
              {creditOk ? "✅" : "⚠️"} Credit Limit Check
            </div>
            <div className="text-xs text-gray-600">
              Limit: ₹{customer.creditLimit.toLocaleString()} | Outstanding: ₹
              {customer.outstanding.toLocaleString()} | This Order: ₹
              {quotation.totalValue.toLocaleString()} | Status:{" "}
              <strong>{creditOk ? "OK" : "CREDIT BLOCK — Release via VKM3"}</strong>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-1 mb-6">
          <div className="flex justify-between">
            <span className="text-gray-500">Order Type:</span>
            <strong>OR (Standard Order)</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Delivery Date:</span>
            <strong>
              {new Date(Date.now() + 3 * 86400000).toLocaleDateString("en-IN")}
            </strong>
          </div>
          <div className="flex justify-between font-bold text-blue-700 border-t pt-2">
            <span>Net Order Value:</span>
            <span>₹{quotation.totalValue.toLocaleString()}</span>
          </div>
        </div>
        <button
          onClick={handleConfirm}
          disabled={!atpOk}
          className={`w-full py-3 rounded-xl font-semibold ${
            atpOk
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {atpOk ? "Confirm Sales Order →" : "Cannot Proceed — ATP Check Failed"}
        </button>
      </div>
    </div>
  );
}