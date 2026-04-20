import { useState } from "react";
import { customers, products } from "../data/initialData";
import React from 'react'

export default function SalesInquiry({ onSubmit }) {
  const [form, setForm] = useState({
    customerId: "",
    productId: "",
    quantity: "",
  });

  const handleSubmit = () => {
    if (!form.customerId || !form.productId || !form.quantity) {
      alert("Please fill all fields.");
      return;
    }
    const customer = customers.find(c => c.id === form.customerId);
    const product = products.find(p => p.id === form.productId);
    const inquiryDoc = {
      docNumber: "INQ-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      customer,
      product,
      quantity: parseInt(form.quantity),
      status: "Open",
      sapTable: "VBAK (Type: IN - Inquiry)",
    };
    onSubmit(inquiryDoc);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
            SAP T-Code: VA11
          </span>
          <h2 className="text-xl font-bold text-gray-800">Step 1 — Sales Inquiry</h2>
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Customer submits an inquiry for medicines. SAP stores this in table{" "}
          <strong>VBAK</strong> (header) and <strong>VBAP</strong> (items) with
          document type <strong>IN</strong>.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Customer
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.customerId}
              onChange={e => setForm({ ...form, customerId: e.target.value })}
            >
              <option value="">-- Choose Customer --</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} (Credit Limit: ₹{c.creditLimit.toLocaleString()})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Product
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.productId}
              onChange={e => setForm({ ...form, productId: e.target.value })}
            >
              <option value="">-- Choose Product --</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>
                  {p.id} — {p.name} (₹{p.price}/{p.unit})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity (Boxes)
            </label>
            <input
              type="number"
              min="1"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.quantity}
              onChange={e => setForm({ ...form, quantity: e.target.value })}
              placeholder="e.g. 100"
            />
          </div>
        </div>
        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 font-semibold"
        >
          Submit Inquiry →
        </button>
      </div>
    </div>
  );
}