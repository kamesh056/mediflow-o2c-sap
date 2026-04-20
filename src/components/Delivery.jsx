// import React from 'react'
export default function Delivery({ salesOrder, onSubmit }) {
  const product = salesOrder.quotation.inquiry.product;
  const qty = salesOrder.quotation.inquiry.quantity;

  const handleCreate = () => {
    const delivery = {
      docNumber: "DEL-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      salesOrder,
      pickingStatus: "Completed",
      pgiDate: new Date().toLocaleDateString("en-IN"),
      movementType: "601",
      status: "Goods Issued",
      sapTables: "LIKP (header), LIPS (items), MKPF/MSEG (material doc)",
    };
    onSubmit(delivery);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold">
            SAP T-Code: VL01N / VL02N
          </span>
          <h2 className="text-xl font-bold text-gray-800">Step 4 — Outbound Delivery & PGI</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Warehouse creates Outbound Delivery (type LF), picks {qty} boxes, and posts
          <strong> Post Goods Issue (PGI)</strong> — Movement Type 601.
          Stock reduces in <strong>MARD</strong>. Ownership transfers to customer.
          Accounting: <strong>Dr COGS / Cr Finished Goods Inventory</strong>.
        </p>
        <div className="space-y-3 mb-6">
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-sm">
            <div className="font-semibold mb-2 text-orange-800">📦 Delivery Document Details</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><span className="text-gray-500">Del Type:</span> <strong>LF (Outbound)</strong></div>
              <div><span className="text-gray-500">Table:</span> <strong>LIKP / LIPS</strong></div>
              <div><span className="text-gray-500">Product:</span> <strong>{product.name}</strong></div>
              <div><span className="text-gray-500">Quantity:</span> <strong>{qty} Boxes</strong></div>
              <div><span className="text-gray-500">Picking:</span> <strong>✅ Completed</strong></div>
              <div><span className="text-gray-500">PGI Mvt:</span> <strong>601 (PGI)</strong></div>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800">
            <strong>Accounting Entry (Auto-posted by SAP):</strong><br />
            Dr Cost of Goods Sold (COGS) — ₹{(salesOrder.quotation.totalValue * 0.6).toLocaleString()}<br />
            Cr Finished Goods Inventory — ₹{(salesOrder.quotation.totalValue * 0.6).toLocaleString()}
          </div>
        </div>
        <button
          onClick={handleCreate}
          className="w-full bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600 font-semibold"
        >
          Post Goods Issue (PGI) →
        </button>
      </div>
    </div>
  );
}