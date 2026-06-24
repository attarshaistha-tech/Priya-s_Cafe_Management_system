import React from "react";
import { Sparkles, Pause, Play, Plus, TrendingUp, Clock, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { SimOrder, SimInventoryItem } from "../types";

interface DashboardTabProps {
  isLiveSimOn: boolean;
  setIsLiveSimOn: (val: boolean) => void;
  triggerLiveWalkInOrder: () => void;
  simulatedRevenueTotal: number;
  simOrders: SimOrder[];
  simInventory: SimInventoryItem[];
  totalCompletedOrdersCount: number;
  getSimBestSeller: () => string;
  notifications: { id: number; message: string; type: "info" | "success" | "warning"; time: string }[];
  triggerAIFortune: () => void;
  isLoadingAI: boolean;
  salesForecast: any;
  inventoryForecast: string[] | null;
  businessInsights: string[] | null;
}

export default function DashboardTab({
  isLiveSimOn,
  setIsLiveSimOn,
  triggerLiveWalkInOrder,
  simulatedRevenueTotal,
  simOrders,
  simInventory,
  totalCompletedOrdersCount,
  getSimBestSeller,
  notifications,
  triggerAIFortune,
  isLoadingAI,
  salesForecast,
  inventoryForecast,
  businessInsights,
}: DashboardTabProps) {
  return (
    <div className="space-y-6">
      {/* AUTOPILOT PANEL */}
      <div className="bg-slate-900 text-white rounded-xl p-5 shadow-sm border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isLiveSimOn ? "bg-emerald-400" : "bg-slate-400"}`}></span>
            <span className={`relative inline-flex rounded-full h-3 w-3 ${isLiveSimOn ? "bg-emerald-500" : "bg-slate-500"}`}></span>
          </div>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-amber-500 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Auto-Pilot Cafe Simulation Engine
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
              {isLiveSimOn 
                ? "Running live: Simulating walk-in patrons, kitchen cooks, baristas, and live stock depletion in real-time." 
                : "Paused: Auto-pilot is disabled. You can place manual orders in the POS Checkout Register tab."}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsLiveSimOn(!isLiveSimOn)}
            className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
              isLiveSimOn 
                ? "bg-amber-600 hover:bg-amber-700 text-white shadow-md shadow-amber-600/10" 
                : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            }`}
          >
            {isLiveSimOn ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Pause Auto-Pilot
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Resume Auto-Pilot
              </>
            )}
          </button>
          <button
            onClick={triggerLiveWalkInOrder}
            className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> Force Walk-in
          </button>
        </div>
      </div>

      {/* TOP STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <p className="text-xs text-slate-500 font-semibold mb-1 uppercase tracking-wider">Collected Revenue</p>
          <h3 className="text-2xl font-bold text-slate-900">₹{simulatedRevenueTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
          <p className="text-[10px] text-green-600 font-bold mt-1">↑ 12% vs yesterday • 5% GST incl.</p>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <p className="text-xs text-slate-500 font-semibold mb-1 uppercase tracking-wider">Active Orders</p>
          <h3 className="text-2xl font-bold text-slate-900">
            {simOrders.filter(o => o.status !== "Completed" && o.status !== "Cancelled").length}
          </h3>
          <p className="text-[10px] text-slate-400 font-bold mt-1">
            {simOrders.filter(o => o.status === "Preparing").length} Preparing • {simOrders.filter(o => o.status === "Ready").length} Ready
          </p>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <p className="text-xs text-slate-500 font-semibold mb-1 uppercase tracking-wider">Avg. Bill Value</p>
          <h3 className="text-2xl font-bold text-slate-900">
            ₹{totalCompletedOrdersCount > 0 ? Math.round(simulatedRevenueTotal / totalCompletedOrdersCount) : 0}
          </h3>
          <p className="text-[10px] text-amber-600 font-bold mt-1 truncate">
            Best Seller: {getSimBestSeller().split(" ")[0]}
          </p>
        </div>
        
        <div className={`bg-white p-5 rounded-xl shadow-sm border border-slate-200 transition-all ${
          simInventory.some(item => item.quantity < item.low_stock_limit) 
            ? "ring-2 ring-red-100 border-red-200" 
            : ""
        }`}>
          <p className={`text-xs font-bold mb-1 uppercase tracking-wider ${
            simInventory.some(item => item.quantity < item.low_stock_limit) ? "text-red-500 underline" : "text-slate-500"
          }`}>
            Stock Alerts
          </p>
          <h3 className={`text-2xl font-bold ${
            simInventory.some(item => item.quantity < item.low_stock_limit) ? "text-red-600" : "text-slate-900"
          }`}>
            {simInventory.filter(item => item.quantity < item.low_stock_limit).length.toString().padStart(2, "0")} Items
          </h3>
          <p className={`text-[10px] font-bold mt-1 ${
            simInventory.some(item => item.quantity < item.low_stock_limit) ? "text-red-400 italic" : "text-slate-400"
          }`}>
            {simInventory.some(item => item.quantity < item.low_stock_limit) 
              ? `${simInventory.find(item => item.quantity < item.low_stock_limit)?.item_name} below safe limit`
              : "All ingredients well-stocked"
            }
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: LIVE ACTIVITY LOGS */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600" />
              Live Cafe Feed & Notifications
            </h3>
            <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full font-mono uppercase">
              Updates in Real-Time
            </span>
          </div>
          <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
            {notifications.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                No events registered yet. Enable Autopilot or place manual orders to watch events live!
              </div>
            ) : (
              notifications.map((n) => (
                <div key={n.id} className="p-3 bg-slate-50 hover:bg-slate-100/50 rounded-lg border border-slate-100 flex justify-between items-center transition-all text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">
                      {n.type === "success" ? "✅" : n.type === "warning" ? "⚠️" : "🔔"}
                    </span>
                    <span className="font-semibold text-slate-700">{n.message}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{n.time}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT: AI PREDICTIONS CARD */}
        <div className="lg:col-span-4 bg-slate-900 rounded-xl p-5 text-white flex flex-col justify-between relative overflow-hidden shadow-md">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-600/20 rounded-full blur-2xl"></div>
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">✨</span>
              <h2 className="text-xs font-extrabold tracking-tight text-amber-500 uppercase">AI SALES PREDICTOR</h2>
            </div>
            
            <div className="mb-4">
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1">Estimated Revenue (Next Month)</p>
              <h4 className="text-3xl font-light tracking-tight text-white">₹1,75,400.00</h4>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
                <p className="text-[9px] text-slate-500 font-bold uppercase">CONFIDENCE</p>
                <p className="text-xs font-bold text-amber-400">94.2%</p>
              </div>
              <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
                <p className="text-[9px] text-slate-500 font-bold uppercase">GROWTH TREND</p>
                <p className="text-xs font-bold text-green-400">+18.4%</p>
              </div>
            </div>
          </div>

          <div>
            <button
              onClick={triggerAIFortune}
              disabled={isLoadingAI}
              className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-slate-850 text-white font-bold py-2 rounded-lg text-[10px] tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {isLoadingAI ? (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Forecasting...
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 text-amber-200" />
                  Execute AI Projections
                </>
              )}
            </button>

            {salesForecast && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 pt-4 border-t border-slate-800 space-y-3.5 text-xs text-slate-300"
              >
                <div>
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block mb-1.5">Machine Learning Ingredient Forecast</span>
                  <ul className="space-y-1 text-[11px] leading-relaxed text-slate-300">
                    {inventoryForecast?.map((f, i) => (
                      <li key={i} className="flex gap-1.5 items-start">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block mb-1.5">Auto-Generated Business Insights</span>
                  <ul className="space-y-1 text-[11px] leading-relaxed text-slate-300">
                    {businessInsights?.map((f, i) => (
                      <li key={i} className="flex gap-1.5 items-start">
                        <span className="text-amber-500 font-bold">▸</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
