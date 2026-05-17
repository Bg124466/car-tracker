import React, { useState } from 'react';

export default function Home() {
  // Sample state for backend replacement
  const [fleetStats] = useState({ total: 12, active: 8, idling: 2, parked: 2, alerts: 3 });
  
  const alerts = [
    { id: 1, type: 'critical', msg: 'Vehicle #3: Harsh Braking detected', time: '2 mins ago' },
    { id: 2, type: 'warning', msg: 'Vehicle #7: Low Battery', time: '15 mins ago' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Fleet Dashboard</h1>
        <span className="text-sm text-slate-500">{new Date().toLocaleDateString()}</span>
      </header>

      {/* Grid Layout */}
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-2">
        
        {/* Row 1: Quick Status Overview */}
        <section className="bg-white p-5 rounded-lg shadow-sm border border-slate-100 lg:col-span-2">
          <h2 className="text-base font-semibold text-slate-700 mb-4">Quick Status Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            <div className="p-4 bg-white rounded-md border-l-4 border-blue-500 shadow-sm">
              <span className="block text-2xl font-bold text-slate-900">{fleetStats.total}</span>
              <span className="text-xs font-medium text-slate-500">Total Vehicles</span>
            </div>
            
            <div className="p-4 bg-white rounded-md border-l-4 border-emerald-500 shadow-sm">
              <span className="block text-2xl font-bold text-slate-900">{fleetStats.active}</span>
              <span className="text-xs font-medium text-slate-500">Active</span>
            </div>
            
            <div className="p-4 bg-white rounded-md border-l-4 border-amber-500 shadow-sm">
              <span className="block text-2xl font-bold text-slate-900">{fleetStats.idling}</span>
              <span className="text-xs font-medium text-slate-500">Idling</span>
            </div>
            
            <div className="p-4 bg-white rounded-md border-l-4 border-red-500 shadow-sm">
              <span className="block text-2xl font-bold text-slate-900">{fleetStats.alerts}</span>
              <span className="text-xs font-medium text-slate-500">Active Alerts</span>
            </div>

          </div>
        </section>

        {/* Column Left: Performance & Safety */}
        <div className="flex flex-col gap-6">
          <section className="bg-white p-5 rounded-lg shadow-sm border border-slate-100">
            <h2 className="text-base font-semibold text-slate-700 mb-4">Key Performance Metrics</h2>
            <div className="flex justify-between py-3 border-b border-slate-100 text-sm text-slate-600">
              <span>Avg Fuel Efficiency</span>
              <strong className="text-slate-800">8.4 L/100km</strong>
            </div>
            <div className="flex justify-between py-3 border-b border-slate-100 text-sm text-slate-600">
              <span>Utilization Rate</span>
              <strong className="text-slate-800">76%</strong>
            </div>
            <div className="flex justify-between py-3 text-sm text-slate-600">
              <span>Total Distance (Today)</span>
              <strong className="text-slate-800">1,420 km</strong>
            </div>
          </section>

          <section className="bg-white p-5 rounded-lg shadow-sm border border-slate-100">
            <h2 className="text-base font-semibold text-slate-700 mb-4">Safety Analytics</h2>
            <div className="flex justify-between py-3 border-b border-slate-100 text-sm text-slate-600">
              <span>Harsh Braking Events</span>
              <span className="font-semibold text-red-500">14</span>
            </div>
            <div className="flex justify-between py-3 text-sm text-slate-600">
              <span>Speeding Violations</span>
              <span className="font-semibold text-red-500">3</span>
            </div>
          </section>
        </div>

        {/* Column Right: Alerts & Maintenance */}
        <div className="flex flex-col gap-6">
          <section className="bg-white p-5 rounded-lg shadow-sm border border-slate-100">
            <h2 className="text-base font-semibold text-slate-700 mb-4">Recent Critical Alerts</h2>
            <div className="flex flex-col gap-2">
              {alerts.map(alert => (
                <div key={alert.id} className="p-3 bg-red-50 rounded-md border-l-4 border-red-500">
                  <div className="text-sm font-medium text-red-800">{alert.msg}</div>
                  <div className="text-xs text-red-600 mt-1">{alert.time}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-5 rounded-lg shadow-sm border border-slate-100">
            <h2 className="text-base font-semibold text-slate-700 mb-4">Maintenance Reminders</h2>
            <div className="flex justify-between py-3 border-b border-slate-100 text-sm text-slate-600">
              <span>Vehicle #2 (Oil Change)</span>
              <strong className="text-amber-600">In 350 km</strong>
            </div>
            <div className="flex justify-between py-3 text-sm text-slate-600">
              <span>Vehicle #5 (Insurance)</span>
              <strong className="text-red-500">Due in 2 days</strong>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
