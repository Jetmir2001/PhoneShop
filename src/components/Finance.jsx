 import React, { useState } from "react";
import "./Finance.css";

const financingOptions = [
  { id: 1, months: 6, rate: 0.0 },
  { id: 2, months: 12, rate: 0.0 },
  { id: 3, months: 24, rate: 0.02 },
  { id: 4, months: 36, rate: 0.03 },
];

const Financing = ({ price = 999 }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const calculateMonthly = (months, rate) => {
    return ((price * (1 + rate)) / months).toFixed(2);
  };

  return (
    <section className="financing-section">
      <h2>Financing Options</h2>
      <p className="financing-subtitle">
        Pay over time with flexible monthly plans.
      </p>

      <div className="financing-grid">
        {financingOptions.map((plan) => (
          <div
            key={plan.id}
            className={`finance-card ${
              selectedPlan?.id === plan.id ? "selected" : ""
            }`}
            onClick={() => setSelectedPlan(plan)}
          >
            <h3>{plan.months} months</h3>
            <p>
              Monthly: ${calculateMonthly(plan.months, plan.rate)}
            </p>
            {plan.rate > 0 && <span className="interest">Interest: {(plan.rate*100).toFixed(0)}%</span>}
          </div>
        ))}
      </div>

      {selectedPlan && (
        <div className="financing-summary">
          <p>
            You selected a <strong>{selectedPlan.months}-month</strong> plan.
          </p>
          <p>
            Monthly payment: <strong>${calculateMonthly(selectedPlan.months, selectedPlan.rate)}</strong>
          </p>
          {selectedPlan.rate > 0 && (
            <p>Interest: <strong>{(selectedPlan.rate*100).toFixed(0)}%</strong></p>
          )}
        </div>
      )}
    </section>
  );
};

export default Financing;
