import React from "react";
import { Coffee, Printer } from "lucide-react";
import { SimOrder, SimCustomer } from "../types";

interface KitchenTabProps {
  simOrders: SimOrder[];
  simCustomers: SimCustomer[];
  updateOrderStatus: (id: number, status: SimOrder["status"]) => void;
  setShowInvoicedOrder: (order: SimOrder | null) => void;
  setInvoiceLookupId: (id: number | null) => void;
}

export default function KitchenTab({
  simOrders,
  simCustomers,
  updateOrderStatus,
  setShowInvoicedOrder,
  setInvoiceLookupId,
}: KitchenTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
            <Coffee className="w-5 h-5 text-amber-600 animate-bounce" />
            Live Kitchen Order Display System (KDS)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Advance order progress states in real-time as baristas and cooks prepare items</p>
        </div>
        <div className="bg-slate-900 text-amber-500 font-bold text-xs py-1 px-3 rounded-lg border border-slate-800 font-mono">
          ACTIVE QUEUE: {simOrders.filter(o => o.status !== "Completed" && o.status !== "Cancelled").length} ORDERS
        </div>
      </div>

      {/* KANBAN BOARD */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
        
        {/* COL 1: PENDING */}
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/60 flex flex-col gap-3 min-h-[450px]">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">📥 Pending ({simOrders.filter(o => o.status === "Pending").length})</span>
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
          </div>
          
          <div className="space-y-3 overflow-y-auto max-h-[600px] pr-0.5">
            {simOrders.filter(o => o.status === "Pending").length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-400 italic bg-white border border-slate-150 rounded-xl p-4">
                No pending tickets.
              </div>
            ) : (
              simOrders.filter(o => o.status === "Pending").map(order => {
                const cust = simCustomers.find(c => c.id === order.customer_id);
                return (
                  <div key={order.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-amber-400/70 transition-all flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono font-bold text-slate-900 text-xs">#{order.id}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{order.created_at.substring(11, 16)}</span>
                    </div>
                    
                    <div className="font-bold text-slate-800 text-xs mb-3 space-y-0.5">
                      {order.items.map((i, idx) => (
                        <div key={idx} className="flex justify-between bg-slate-50 p-1 rounded border border-slate-100/50">
                          <span>{i.product_name}</span>
                          <span className="text-amber-700 font-mono">x{i.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[10px] text-slate-500 mb-4 pb-2 border-b border-slate-100">
                      Patron: <strong className="text-slate-700">{cust ? cust.name : "Walk-in"}</strong>
                    </div>

                    <button
                      onClick={() => updateOrderStatus(order.id, "Preparing")}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-1.5 rounded-lg text-[10px] uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      🧑‍🍳 Start Prep
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* COL 2: PREPARING */}
        <div className="bg-blue-50/40 rounded-xl p-3 border border-blue-100 flex flex-col gap-3 min-h-[450px]">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">🔥 Preparing ({simOrders.filter(o => o.status === "Preparing").length})</span>
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          </div>
          
          <div className="space-y-3 overflow-y-auto max-h-[600px] pr-0.5">
            {simOrders.filter(o => o.status === "Preparing").length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-400 italic bg-white border border-slate-150 rounded-xl p-4">
                No active cooking.
              </div>
            ) : (
              simOrders.filter(o => o.status === "Preparing").map(order => {
                const cust = simCustomers.find(c => c.id === order.customer_id);
                return (
                  <div key={order.id} className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs hover:border-blue-400 transition-all flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono font-bold text-blue-900 text-xs">#{order.id}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{order.created_at.substring(11, 16)}</span>
                    </div>
                    
                    <div className="font-bold text-slate-800 text-xs mb-3 space-y-0.5">
                      {order.items.map((i, idx) => (
                        <div key={idx} className="flex justify-between bg-blue-50/50 p-1 rounded border border-blue-100/30">
                          <span>{i.product_name}</span>
                          <span className="text-blue-700 font-mono">x{i.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[10px] text-slate-500 mb-4 pb-2 border-b border-slate-100">
                      Patron: <strong className="text-slate-700">{cust ? cust.name : "Walk-in"}</strong>
                    </div>

                    <button
                      onClick={() => updateOrderStatus(order.id, "Ready")}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-1.5 rounded-lg text-[10px] uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      ☕ Ready to Serve
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* COL 3: READY */}
        <div className="bg-purple-50/40 rounded-xl p-3 border border-purple-100 flex flex-col gap-3 min-h-[450px]">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">🛎️ Ready ({simOrders.filter(o => o.status === "Ready").length})</span>
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
          </div>
          
          <div className="space-y-3 overflow-y-auto max-h-[600px] pr-0.5">
            {simOrders.filter(o => o.status === "Ready").length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-400 italic bg-white border border-slate-150 rounded-xl p-4">
                No plates on counter.
              </div>
            ) : (
              simOrders.filter(o => o.status === "Ready").map(order => {
                const cust = simCustomers.find(c => c.id === order.customer_id);
                return (
                  <div key={order.id} className="bg-white border border-purple-200 rounded-xl p-4 shadow-xs hover:border-purple-400 transition-all flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono font-bold text-purple-900 text-xs">#{order.id}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{order.created_at.substring(11, 16)}</span>
                    </div>
                    
                    <div className="font-bold text-slate-800 text-xs mb-3 space-y-0.5">
                      {order.items.map((i, idx) => (
                        <div key={idx} className="flex justify-between bg-purple-50/50 p-1 rounded border border-purple-100/30">
                          <span>{i.product_name}</span>
                          <span className="text-purple-700 font-mono">x{i.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[10px] text-slate-500 mb-4 pb-2 border-b border-slate-100">
                      Patron: <strong className="text-slate-700">{cust ? cust.name : "Walk-in"}</strong>
                    </div>

                    <button
                      onClick={() => updateOrderStatus(order.id, "Completed")}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-1.5 rounded-lg text-[10px] uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      ✅ Serve & Complete
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* COL 4: HISTORIC (COMPLETED / CANCELLED) */}
        <div className="bg-slate-100 rounded-xl p-3 border border-slate-200 flex flex-col gap-3 min-h-[450px]">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">🗄️ Delivered & Done ({simOrders.filter(o => o.status === "Completed" || o.status === "Cancelled").length})</span>
            <span className="w-2 h-2 rounded-full bg-slate-400"></span>
          </div>
          
          <div className="space-y-3 overflow-y-auto max-h-[600px] pr-0.5">
            {simOrders.filter(o => o.status === "Completed" || o.status === "Cancelled").length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-400 italic bg-white border border-slate-150 rounded-xl p-4">
                Roster is blank.
              </div>
            ) : (
              simOrders.filter(o => o.status === "Completed" || o.status === "Cancelled").slice(0, 5).map(order => {
                const cust = simCustomers.find(c => c.id === order.customer_id);
                const isCompleted = order.status === "Completed";
                return (
                  <div key={order.id} className="bg-white border border-slate-200 rounded-xl p-3 shadow-xs opacity-85 hover:opacity-100 transition-all flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-1.5">
                      <span className={`font-mono font-bold text-xs ${isCompleted ? "text-slate-700" : "text-rose-600 line-through"}`}>#{order.id}</span>
                      <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${isCompleted ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                        {order.status}
                      </span>
                    </div>
                    
                    <p className="text-[11px] font-bold text-slate-600 mb-2 truncate">
                      {order.items.map(i => `${i.product_name} x${i.quantity}`).join(", ")}
                    </p>

                    {isCompleted && (
                      <button
                        onClick={() => {
                          setShowInvoicedOrder(order);
                          setInvoiceLookupId(order.id);
                        }}
                        className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-1 rounded-lg text-[9px] uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1 transition-colors"
                      >
                        <Printer className="w-2.5 h-2.5" /> Re-Print Receipt
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
