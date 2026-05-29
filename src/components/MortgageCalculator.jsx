import { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';

export default function MortgageCalculator({ propertyPrice }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20); // 20%
  const [interestRate, setInterestRate] = useState(18); // 18% annual
  const [loanTerm, setLoanTerm] = useState(15); // 15 years

  const downPaymentAmount = (propertyPrice * downPaymentPct) / 100;
  const principalAmount = propertyPrice - downPaymentAmount;

  // Monthly payment calculation
  const monthlyPayment = useMemo(() => {
    if (interestRate === 0) return principalAmount / (loanTerm * 12);
    const r = (interestRate / 100) / 12; // Monthly interest rate
    const n = loanTerm * 12; // Total number of months
    const m = (principalAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return m;
  }, [principalAmount, interestRate, loanTerm]);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md mt-6">
      <h3 className="text-lg font-extrabold text-slate-950 mb-5 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-amber-500" /> Mortgage Estimator
      </h3>
      
      <div className="space-y-5">
        {/* Down Payment */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs uppercase font-bold text-slate-400">Down Payment ({downPaymentPct}%)</label>
            <span className="text-xs font-bold text-slate-900">
              {downPaymentAmount.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs uppercase font-bold text-slate-400">Interest Rate</label>
            <span className="text-xs font-bold text-slate-900">{interestRate}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="35"
            step="0.5"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>

        {/* Loan Term */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs uppercase font-bold text-slate-400">Loan Term (Years)</label>
            <span className="text-xs font-bold text-slate-900">{loanTerm} Yrs</span>
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>

        {/* Total Monthly Payment Output */}
        <div className="pt-4 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Estimated Repayment</p>
          <p className="text-2xl font-black text-slate-900">
            {monthlyPayment.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })}
            <span className="text-sm font-medium text-slate-500"> / month</span>
          </p>
        </div>
      </div>
    </div>
  );
}
