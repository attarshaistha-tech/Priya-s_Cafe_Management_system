import React from "react";
import { Users, UserCheck, Trash2, Clock, UserX, UserMinus } from "lucide-react";
import { SimCustomer, SimEmployee } from "../types";

interface TeamTabProps {
  simCustomers: SimCustomer[];
  registerCustomer: (e: React.FormEvent) => void;
  newCustName: string;
  setNewCustName: (val: string) => void;
  newCustPhone: string;
  setNewCustPhone: (val: string) => void;
  newCustEmail: string;
  setNewCustEmail: (val: string) => void;
  simEmployees: SimEmployee[];
  handleFireEmployee: (id: number) => void;
  handleAddNewEmployee: (e: React.FormEvent) => void;
  newEmpId: string;
  setNewEmpId: (val: string) => void;
  newEmpName: string;
  setNewEmpName: (val: string) => void;
  newEmpRole: "Admin" | "Manager" | "Cashier";
  setNewEmpRole: (val: "Admin" | "Manager" | "Cashier") => void;
  newEmpSalary: string;
  setNewEmpSalary: (val: string) => void;
  handleToggleClockIn: (id: number) => void;
  currentTime: Date;
}

export default function TeamTab({
  simCustomers,
  registerCustomer,
  newCustName,
  setNewCustName,
  newCustPhone,
  setNewCustPhone,
  newCustEmail,
  setNewCustEmail,
  simEmployees,
  handleFireEmployee,
  handleAddNewEmployee,
  newEmpId,
  setNewEmpId,
  newEmpName,
  setNewEmpName,
  newEmpRole,
  setNewEmpRole,
  newEmpSalary,
  setNewEmpSalary,
  handleToggleClockIn,
  currentTime,
}: TeamTabProps) {

  // Helper to calculate elapsed time for a clocked-in employee
  const getElapsedShiftTime = (emp: SimEmployee, current: Date): string => {
    if (!emp.isClockedIn || !emp.lastClockInTime) return "Offline";
    const start = new Date(emp.lastClockInTime);
    const diffMs = current.getTime() - start.getTime();
    if (diffMs < 0) return "0s";
    
    const diffSecs = Math.floor(diffMs / 1000);
    if (diffSecs < 60) {
      return `${diffSecs}s active`;
    }
    
    const diffMins = Math.floor(diffSecs / 60);
    const diffHrs = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    
    if (diffHrs > 0) {
      return `${diffHrs}h ${mins}m active`;
    }
    return `${diffMins}m active`;
  };

  const activeOnFloorCount = simEmployees.filter(emp => emp.isClockedIn).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* REGISTER NEW CUSTOMERS */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
            <Users className="w-4 h-4 text-amber-600" />
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800">Register New Customer</h3>
          </div>
          <form onSubmit={registerCustomer} className="space-y-3">
            <div>
              <label className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Full Name</label>
              <input 
                type="text" 
                placeholder="e.g. Priya Sharma" 
                value={newCustName}
                onChange={(e) => setNewCustName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-amber-600 font-medium" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Indian Mobile No. (10 Digits)</label>
              <input 
                type="text" 
                placeholder="e.g. 9876543210" 
                value={newCustPhone}
                onChange={(e) => setNewCustPhone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-amber-600 font-mono" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Email (Optional)</label>
              <input 
                type="email" 
                placeholder="e.g. name@example.in" 
                value={newCustEmail}
                onChange={(e) => setNewCustEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-amber-600" 
              />
            </div>
            <button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm">
              Register Profile
            </button>
          </form>
        </div>

        {/* TEAM & STAFF MANAGER */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-amber-600" />
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800">Staff & Employee Directory</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full font-mono uppercase border border-emerald-100 animate-pulse">
                {activeOnFloorCount} On Floor
              </span>
              <span className="text-[10px] bg-amber-50 text-amber-800 font-bold px-2 py-0.5 rounded font-mono uppercase">
                Payroll Records
              </span>
            </div>
          </div>
          
          {/* VISUAL ON THE FLOOR INDICATOR BANNER */}
          {activeOnFloorCount > 0 ? (
            <div className="mb-4 bg-emerald-50 border border-emerald-100 p-3 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-bold text-emerald-900">
                  Currently Active Floor Crew:
                </span>
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {simEmployees.filter(e => e.isClockedIn).map(e => (
                  <span key={e.id} className="text-[10px] bg-white border border-emerald-200 text-emerald-800 font-bold px-2 py-0.5 rounded shadow-2xs">
                    {e.name.split(' ')[0]} ({e.role})
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="mb-4 bg-slate-50 border border-slate-200 p-3 rounded-lg text-center text-[11px] text-slate-500 flex items-center justify-center gap-2">
              <UserX className="w-3.5 h-3.5 text-slate-400" />
              <span>No staff members are currently clocked in. The floor is inactive.</span>
            </div>
          )}

          <div className="space-y-2 max-h-[240px] overflow-y-auto mb-4 pr-1">
            {simEmployees.map(emp => {
              const clockInStatus = !!emp.isClockedIn;
              const elapsed = getElapsedShiftTime(emp, currentTime);

              return (
                <div key={emp.id} className={`p-3 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs transition-all ${
                  clockInStatus 
                    ? "bg-emerald-50/60 border-emerald-200" 
                    : "bg-slate-50 border-slate-100 hover:bg-slate-100/50"
                }`}>
                  <div className="flex items-start gap-2.5">
                    {/* Status Dot */}
                    <div className="mt-1">
                      {clockInStatus ? (
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                      ) : (
                        <span className="block h-2.5 w-2.5 rounded-full bg-slate-300"></span>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">{emp.name}</span>
                        {clockInStatus && (
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.2 rounded uppercase border border-emerald-200">
                            ON FLOOR
                          </span>
                        )}
                      </div>
                      
                      <div className="flex gap-2 text-[10px] text-slate-500 font-mono items-center mt-0.5">
                        <span>{emp.employee_id}</span>
                        <span>•</span>
                        <span className="bg-amber-100 text-amber-800 font-bold px-1 rounded uppercase text-[9px]">{emp.role}</span>
                        <span>•</span>
                        <span className="font-bold text-slate-700">₹{emp.salary.toLocaleString()}/mo</span>
                      </div>

                      {/* Shift Timer status */}
                      <div className="flex items-center gap-1 mt-1 text-[10px] font-mono text-slate-500">
                        <Clock className={`w-3 h-3 ${clockInStatus ? "text-emerald-600 animate-pulse" : "text-slate-400"}`} />
                        <span className={clockInStatus ? "text-emerald-700 font-bold" : "text-slate-400"}>
                          Shift: {elapsed}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                    <button
                      onClick={() => handleToggleClockIn(emp.id)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-wide transition-all cursor-pointer border ${
                        clockInStatus 
                          ? "bg-red-50 hover:bg-red-100 text-red-700 border-red-200" 
                          : "bg-white hover:bg-emerald-50 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {clockInStatus ? "Clock Out" : "Clock In"}
                    </button>
                    
                    <button 
                      onClick={() => handleFireEmployee(emp.id)}
                      className="text-red-500 hover:text-red-700 cursor-pointer p-1 rounded-full hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/85">
            <span className="text-[10px] font-bold text-slate-700 block mb-2 uppercase tracking-wider">Enlist Staff Record</span>
            <form onSubmit={handleAddNewEmployee} className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input 
                  type="text" 
                  placeholder="EMP CODE" 
                  value={newEmpId}
                  onChange={(e) => setNewEmpId(e.target.value)}
                  className="bg-white border border-slate-200 text-[10px] px-2 py-1.5 rounded focus:outline-none focus:border-amber-600 font-mono"
                />
                <input 
                  type="text" 
                  placeholder="Staff Name" 
                  value={newEmpName}
                  onChange={(e) => setNewEmpName(e.target.value)}
                  className="bg-white border border-slate-200 text-[10px] px-2 py-1.5 rounded focus:outline-none focus:border-amber-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newEmpRole}
                  onChange={(e) => setNewEmpRole(e.target.value as any)}
                  className="bg-white border border-slate-200 text-[10px] px-1 py-1.5 rounded focus:outline-none focus:border-amber-600 font-medium"
                >
                  <option value="Cashier">Cashier</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                </select>
                <input 
                  type="number" 
                  placeholder="INR Wage ₹" 
                  value={newEmpSalary}
                  onChange={(e) => setNewEmpSalary(e.target.value)}
                  className="bg-white border border-slate-200 text-[10px] px-2 py-1.5 rounded focus:outline-none focus:border-amber-600 font-mono"
                />
              </div>
              <button type="submit" className="w-full bg-slate-800 hover:bg-slate-950 text-white font-bold text-[9px] uppercase py-2 rounded cursor-pointer transition-all tracking-wider">
                Enlist Staff Record
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* PATRON DATABASE CRM INDEX */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-4 h-4 text-amber-600" />
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800">Patron Loyalty Database (CRM)</h3>
        </div>
        <div className="overflow-x-auto text-xs border border-slate-100 rounded-xl">
          <table className="w-full text-left">
            <thead className="bg-slate-50 font-bold uppercase text-[10px] text-slate-500 border-b border-slate-100 tracking-wider">
              <tr>
                <th className="px-4 py-3">Patron Name</th>
                <th className="px-4 py-3">Lookup Contact</th>
                <th className="px-4 py-3 text-right">Total Visits</th>
                <th className="px-4 py-3 text-right">Active Points Balance</th>
                <th className="px-4 py-3 text-right">Cumulative Spending</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {simCustomers.map(cust => (
                <tr key={cust.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3.5 font-bold text-slate-800">{cust.name}</td>
                  <td className="px-4 py-3.5 font-mono text-slate-600">+91 {cust.phone_number}</td>
                  <td className="px-4 py-3.5 text-right font-semibold text-slate-700">{cust.total_orders} orders</td>
                  <td className="px-4 py-3.5 text-right text-amber-600 font-extrabold font-mono">{cust.loyalty_points} pts</td>
                  <td className="px-4 py-3.5 text-right font-extrabold text-slate-800 font-mono animate-fade-in">₹{cust.total_spending.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
