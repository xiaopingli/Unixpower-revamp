
import React, { useState, useMemo } from 'react';

const MaintenanceCalculator: React.FC = () => {
  const [cameraCount, setCameraCount] = useState(16);
  const [accessPoints, setAccessPoints] = useState(4);
  const [urgency, setUrgency] = useState<'Standard' | 'Critical'>('Standard');

  const estimate = useMemo(() => {
    const base = (cameraCount * 15) + (accessPoints * 40);
    const multiplier = urgency === 'Critical' ? 1.5 : 1.0;
    const final = base * multiplier;
    
    if (final > 1500) return { tier: 'Platinum', cost: Math.round(final), features: ['2-hour Response', 'On-site Spare Parts', 'Monthly Health Check', '24/7 Priority Support'] };
    if (final > 600) return { tier: 'Gold', cost: Math.round(final), features: ['4-hour Response', 'Next-Day Replacement', 'Quarterly Health Check'] };
    return { tier: 'Silver', cost: Math.round(final), features: ['8-hour Response', 'Off-site Diagnostics', 'Bi-annual Maintenance'] };
  }, [cameraCount, accessPoints, urgency]);

  return (
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
      <div className="navy-bg p-6 text-white">
        <h3 className="text-xl font-bold flex items-center">
          <i className="fas fa-calculator mr-2"></i> SLA Maintenance Estimator
        </h3>
        <p className="text-blue-100 text-sm mt-1">Estimate your professional support contract</p>
      </div>
      
      <div className="p-8">
        <div className="space-y-6">
          <div>
            <label htmlFor="camera-count" className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Total Surveillance Points: {cameraCount}</label>
            <input 
              id="camera-count"
              aria-label="Total Surveillance Points"
              type="range" min="4" max="256" step="4" 
              value={cameraCount} onChange={(e) => setCameraCount(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#002366]"
            />
          </div>
          
          <div>
            <label htmlFor="access-points" className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Access Control Terminals: {accessPoints}</label>
            <input 
              id="access-points"
              aria-label="Access Control Terminals"
              type="range" min="1" max="50" step="1" 
              value={accessPoints} onChange={(e) => setAccessPoints(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#002366]"
            />
          </div>

          <div>
            <label id="urgency-label" className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Operational Requirement</label>
            <div role="group" aria-labelledby="urgency-label" className="flex bg-gray-100 p-1 rounded-md">
              <button 
                aria-pressed={urgency === 'Standard'}
                onClick={() => setUrgency('Standard')}
                className={`flex-1 py-2 text-sm font-bold rounded ${urgency === 'Standard' ? 'bg-white shadow text-[#002366]' : 'text-gray-500'}`}
              >
                Standard (Next Day)
              </button>
              <button 
                aria-pressed={urgency === 'Critical'}
                onClick={() => setUrgency('Critical')}
                className={`flex-1 py-2 text-sm font-bold rounded ${urgency === 'Critical' ? 'bg-[#002366] text-white shadow' : 'text-gray-500'}`}
              >
                Critical (2-4 Hrs)
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 p-6 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <div className="flex justify-between items-start mb-4" aria-live="polite">
            <div>
              <span className={`px-3 py-1 text-xs font-bold rounded-full text-white ${
                estimate.tier === 'Platinum' ? 'bg-indigo-600' : estimate.tier === 'Gold' ? 'bg-yellow-600' : 'bg-gray-600'
              }`}>
                {estimate.tier} PLAN
              </span>
              <p className="mt-2 text-3xl font-black text-gray-800">RM {estimate.cost.toLocaleString()}<span className="text-sm font-normal text-gray-500"> / month</span></p>
            </div>
          </div>
          
          <ul className="space-y-2 mb-6">
            {estimate.features.map((f, i) => (
              <li key={i} className="text-sm text-gray-600 flex items-center">
                <i className="fas fa-check-circle text-green-500 mr-2"></i> {f}
              </li>
            ))}
          </ul>
          
          <button className="w-full py-3 bg-[#002366] text-white rounded font-bold hover:bg-[#001a4d] transition-colors">
            DOWNLOAD FULL QUOTE (PDF)
          </button>
        </div>
        <p className="text-[10px] text-gray-400 mt-4 text-center">* Estimates subject to site assessment and specific hardware selection.</p>
      </div>
    </div>
  );
};

export default MaintenanceCalculator;
