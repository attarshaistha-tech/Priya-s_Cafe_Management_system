import React from "react";
import { Package, RefreshCw, Database } from "lucide-react";
import { SimInventoryItem } from "../types";

interface InventoryTabProps {
  simInventory: SimInventoryItem[];
  handleInventoryRefill: (e: React.FormEvent) => void;
  refillItemId: number;
  setRefillItemId: (id: number) => void;
  refillQty: string;
  setRefillQty: (val: string) => void;
}

export default function InventoryTab({
  simInventory,
  handleInventoryRefill,
  refillItemId,
  setRefillItemId,
  refillQty,
  setRefillQty,
}: InventoryTabProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: CRITICAL GAUGES */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-4 pb-2 border-b border-slate-100">
            <h2 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <Package className="w-4 h-4 text-amber-600" />
              Critical Stock Levels
            </h2>
            {simInventory.some(item => item.quantity < item.low_stock_limit) && (
              <span className="text-[9px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold uppercase animate-pulse">Low Stock Triggered</span>
            )}
          </div>
          
          <div className="space-y-4">
            {simInventory.map(item => {
              const maxCapacity = item.item_name === "Milk" ? 20 
                              : item.item_name === "Coffee Beans" ? 5 
                              : item.item_name === "Sugar" ? 10 
                              : item.item_name === "Tea Powder" ? 5 
                              : item.item_name === "Bread" ? 20 
                              : item.item_name === "Butter" ? 3 
                              : 10;
              const percentage = Math.min(100, Math.max(0, (item.quantity / maxCapacity) * 100));
              const isLow = item.quantity < item.low_stock_limit;
              
              return (
                <div key={item.id} className="p-2.5 bg-slate-50 border border-slate-150/60 rounded-xl">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-bold text-slate-700">{item.item_name}</span>
                    <span className={`font-bold ${isLow ? "text-red-600 font-extrabold" : "text-slate-500"}`}>
                      {item.quantity} / {maxCapacity} {item.unit}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden border border-slate-300/30">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${isLow ? "bg-red-500" : "bg-amber-500"}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400 mt-1">
                    <span>Supplier: {item.supplier}</span>
                    <span>Limit: {item.low_stock_limit} {item.unit}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: REFILL FORM */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5 mb-4 pb-2 border-b border-slate-100">
            <RefreshCw className="w-4 h-4 text-amber-600" />
            Stock Replenishment Desk
          </h2>
          
          <p className="text-xs text-slate-500 mb-5 leading-normal">
            Specify replenishment values to directly increment raw materials in the simulated central database. Out-of-stock menu items are automatically reactivated once items exceed safe limits.
          </p>

          <form onSubmit={handleInventoryRefill} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Select Ingredient</label>
                <select 
                  value={refillItemId} 
                  onChange={(e) => setRefillItemId(parseInt(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 text-xs p-3 rounded-lg focus:outline-none focus:border-amber-600 font-semibold"
                >
                  {simInventory.map(i => (
                    <option key={i.id} value={i.id}>{i.item_name} ({i.unit})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Refill Volume Quantity</label>
                <input 
                  type="number" 
                  step="0.01"
                  placeholder="e.g. 5.0"
                  value={refillQty}
                  onChange={(e) => setRefillQty(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs p-3 rounded-lg focus:outline-none focus:border-amber-600 font-mono font-bold"
                />
              </div>
            </div>
            <button 
              type="submit" 
              className="w-full bg-slate-800 hover:bg-slate-950 text-white font-bold text-xs py-3 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider shadow-md"
            >
              <RefreshCw className="w-4 h-4" />
              Commit Replenishment to database
            </button>
          </form>
        </div>

      </div>

      {/* DETAILED WAREHOUSE DATABASE TABLE */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5 mb-4 border-b border-slate-100 pb-2">
          <Database className="w-4 h-4 text-amber-600" />
          Raw Ingredient Database Index
        </h3>
        
        <div className="overflow-x-auto text-xs border border-slate-100 rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                <th className="p-3">ID</th>
                <th className="p-3">Item Name</th>
                <th className="p-3 text-right">Available Volume</th>
                <th className="p-3 text-right">Safety Alert Limit</th>
                <th className="p-3 text-right">Cost Value</th>
                <th className="p-3 text-right">Supplier registered</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {simInventory.map(item => {
                const isLow = item.quantity < item.low_stock_limit;
                return (
                  <tr key={item.id} className={`hover:bg-slate-50/50 transition-colors ${isLow ? "bg-red-50/20" : ""}`}>
                    <td className="p-3 text-slate-400 font-mono font-bold">#{item.id}</td>
                    <td className="p-3 font-bold text-slate-800">{item.item_name}</td>
                    <td className={`p-3 text-right font-mono font-bold ${isLow ? "text-red-600 font-extrabold animate-pulse" : "text-amber-700"}`}>
                      {item.quantity} {item.unit}
                    </td>
                    <td className="p-3 text-right text-rose-500 font-mono">{item.low_stock_limit} {item.unit}</td>
                    <td className="p-3 text-right font-mono text-slate-600">₹{item.cost_price.toFixed(2)}</td>
                    <td className="p-3 text-right text-slate-500 font-medium">{item.supplier}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
