export default function Navbar({ currentStep }) {
  const steps = ["Inquiry", "Quotation", "Sales Order", "Delivery", "Billing", "Payment"];
  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">🏥 Kamesh Pharma Pvt. Ltd.</h1>
          <p className="text-xs text-blue-300">SAP Order-to-Cash Simulation System</p>
        </div>
        <div className="hidden md:flex gap-2">
          {steps.map((step, i) => (
            <span
              key={step}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                i < currentStep ? "bg-green-500 text-white"
                : i === currentStep ? "bg-yellow-400 text-black"
                : "bg-blue-700 text-blue-300"
              }`}
            >
              {i + 1}. {step}
            </span>
          ))}
        </div>
      </div>
    </nav>
  );
}