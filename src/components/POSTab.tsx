import React from "react";
import { Utensils, ShoppingBag, Users, Search, X, FileText, Printer } from "lucide-react";
import { SimProduct, SimCustomer, SimOrder } from "../types";

interface POSTabProps {
  simProducts: SimProduct[];
  addToCart: (prod: SimProduct) => void;
  cartItems: { product: SimProduct; quantity: number }[];
  removeFromCart: (productId: number) => void;
  getCartTotals: () => { subtotal: number; gst: number; grand: number };
  handlePlaceOrder: () => void;
  simCustomers: SimCustomer[];
  selectedCustomerId: string;
  setSelectedCustomerId: (id: string) => void;
  searchPhone: string;
  setSearchPhone: (phone: string) => void;
  handlePhoneLookup: () => void;
  addNewProduct: (e: React.FormEvent) => void;
  newMenuName: string;
  setNewMenuName: (val: string) => void;
  newMenuCat: "beverage" | "food";
  setNewMenuCat: (val: "beverage" | "food") => void;
  newMenuPrice: string;
  setNewMenuPrice: (val: string) => void;
  simOrders: SimOrder[];
  setShowInvoicedOrder: (order: SimOrder | null) => void;
  setInvoiceLookupId: (id: number | null) => void;
}

export default function POSTab({
  simProducts,
  addToCart,
  cartItems,
  removeFromCart,
  getCartTotals,
  handlePlaceOrder,
  simCustomers,
  selectedCustomerId,
  setSelectedCustomerId,
  searchPhone,
  setSearchPhone,
  handlePhoneLookup,
  addNewProduct,
  newMenuName,
  setNewMenuName,
  newMenuCat,
  setNewMenuCat,
  newMenuPrice,
  setNewMenuPrice,
  simOrders,
  setShowInvoicedOrder,
  setInvoiceLookupId,
}: POSTabProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        {/* THE MENU SHELF */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
            <h3 className="font-bold text-slate-800 flex items-center gap-1.5 text-xs uppercase tracking-wider">
              <Utensils className="w-4 h-4 text-amber-600" />
              Dynamic Menu Shelf
            </h3>
            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">Select product to add to cart</span>
          </div>

          <p className="text-xs text-slate-500 mb-4 bg-amber-50 text-amber-800 p-3 rounded-lg border border-amber-100 leading-relaxed font-sans">
            Ingredient recipe check: Coffee requires Milk, Sandwich needs Bread/Butter, Burger needs Bread/Butter.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[380px] overflow-y-auto pr-1">
            {simProducts.filter(p => !p.is_deleted).map(prod => (
              <button
                key={prod.id}
                disabled={!prod.is_available}
                onClick={() => addToCart(prod)}
                className={`p-3.5 rounded-xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                  prod.is_available 
                    ? "bg-slate-50 hover:bg-amber-50/40 border-slate-200 hover:border-amber-500/40 hover:scale-[1.02]" 
                    : "bg-slate-100 border-slate-200 opacity-60 cursor-not-allowed"
                }`}
              >
                <div className="flex justify-between items-start gap-1">
                  <span className="font-bold text-slate-800 text-xs tracking-tight block">{prod.name}</span>
                  <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold font-mono ${
                    prod.category === "beverage" ? "bg-cyan-50 text-cyan-800 border border-cyan-200" : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  }`}>
                    {prod.category}
                  </span>
                </div>
                
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-amber-700 font-bold font-mono text-sm leading-none">₹{prod.price}</span>
                  <span className={`text-[10px] leading-none ${prod.is_available ? "text-amber-600 bg-amber-50 font-bold px-2 py-1 rounded" : "text-slate-400"}`}>
                    {prod.is_available ? "+ Add" : "Sold Out"}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Add Product Form */}
          <div className="mt-6 pt-4 border-t border-slate-100 bg-slate-50 p-4 rounded-xl">
            <span className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wide">Create New Product SKU (Admin Bypasser)</span>
            <form onSubmit={addNewProduct} className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <input 
                type="text" 
                placeholder="Product Name"
                value={newMenuName}
                onChange={(e) => setNewMenuName(e.target.value)}
                className="col-span-2 bg-white border border-slate-200 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-amber-600"
              />
              <select
                value={newMenuCat}
                onChange={(e) => setNewMenuCat(e.target.value as "beverage" | "food")}
                className="bg-white border border-slate-200 text-xs px-2 py-1.5 rounded-lg focus:outline-none focus:border-amber-600 font-medium"
              >
                <option value="beverage">Beverage</option>
                <option value="food">Food</option>
              </select>
              <input 
                type="number" 
                placeholder="Price ₹"
                value={newMenuPrice}
                onChange={(e) => setNewMenuPrice(e.target.value)}
                className="bg-white border border-slate-200 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-amber-600 font-mono"
              />
              <button type="submit" className="col-span-4 sm:col-span-4 bg-slate-800 hover:bg-slate-950 text-white font-bold text-[10px] uppercase py-2.5 rounded-lg cursor-pointer transition-all tracking-wider">
                Persist Menu Product
              </button>
            </form>
          </div>
        </div>

        {/* TRANSACTIONS & CHECKOUT REGISTER */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-800 flex items-center gap-1.5 text-xs mb-3 uppercase tracking-wider border-b border-slate-100 pb-2">
              <ShoppingBag className="w-4 h-4 text-amber-600" />
              Checkout Desk Register
            </h3>

            {/* Customer Linking */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 mb-4">
              <div className="flex gap-1.5 items-center mb-2">
                <Users className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Link Patron Account</span>
              </div>
              
              <select
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="w-full bg-white border border-slate-200 text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-amber-600"
              >
                <option value="">-- Walk-in Patron (Anonymous) --</option>
                {simCustomers.map(cust => (
                  <option key={cust.id} value={cust.id}>
                    {cust.name} ({cust.phone_number}) - Pts: {cust.loyalty_points}
                  </option>
                ))}
              </select>

              {/* Quick phone search interface */}
              <div className="flex gap-1.5 mt-2.5 pt-2.5 border-t border-slate-200">
                <input 
                  type="text" 
                  placeholder="Or lookup mobile..."
                  value={searchPhone}
                  onChange={(e) => setSearchPhone(e.target.value)}
                  className="flex-1 bg-white border border-slate-200 text-xs px-2.5 py-1 rounded-lg focus:outline-none focus:border-amber-600 font-mono"
                />
                <button 
                  onClick={handlePhoneLookup}
                  type="button" 
                  className="bg-slate-700 text-white rounded-lg px-2.5 text-[10px] font-bold hover:bg-slate-850 cursor-pointer flex items-center gap-1 uppercase"
                >
                  <Search className="w-3 h-3" /> Lookup
                </button>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="border border-slate-200 rounded-xl max-h-[200px] overflow-y-auto mb-3">
              {cartItems.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500 leading-relaxed font-sans">
                  Cart is currently empty.<br />Click products on left menu shelf.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {cartItems.map(item => (
                    <div key={item.product.id} className="p-3 flex items-center justify-between text-xs hover:bg-slate-50">
                      <div className="flex-1 min-w-0 pr-2">
                        <span className="font-bold text-slate-800 block truncate">{item.product.name}</span>
                        <span className="text-[10px] text-slate-500 font-mono">₹{item.product.price} × {item.quantity}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold font-mono">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                        <button 
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Calculations & Checkout Button */}
          {cartItems.length > 0 ? (
            <div className="pt-2 border-t border-slate-100 mt-2">
              <div className="space-y-1.5 text-xs font-mono text-slate-600 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{getCartTotals().subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>CGST (2.5%):</span>
                  <span>₹{(getCartTotals().gst / 2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>SGST (2.5%):</span>
                  <span>₹{(getCartTotals().gst / 2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-slate-900 border-t border-dashed border-slate-200 pt-1.5">
                  <span>Grand Total:</span>
                  <span className="text-amber-700 text-base">₹{getCartTotals().grand.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-amber-600/10 uppercase tracking-wider"
              >
                <ShoppingBag className="w-4 h-4" />
                Confirm Kitchen Order
              </button>
            </div>
          ) : (
            <div className="bg-slate-50 p-4 text-center rounded-xl text-xs text-slate-400 italic">
              Add menu items to compile invoice
            </div>
          )}
        </div>
      </div>

      {/* RECENT COMPLETED LOG */}
      <div className="bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-600" />
            Recent Transaction Log
          </h2>
          <span className="text-[10px] bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider font-mono">
            All Records
          </span>
        </div>
        <div className="overflow-auto max-h-[300px]">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] text-slate-500 font-bold uppercase border-b border-slate-100 tracking-wider">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Items Purchased</th>
                <th className="px-4 py-3">Patron Name</th>
                <th className="px-4 py-3 text-right">Grand Total</th>
                <th className="px-4 py-3">Workflow State</th>
                <th className="px-4 py-3 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="text-xs divide-y divide-slate-100">
              {simOrders.map(order => {
                const associatedCust = simCustomers.find(c => c.id === order.customer_id);
                return (
                  <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-3 font-mono font-bold text-slate-900">#{order.id}</td>
                    <td className="px-4 py-3 font-bold text-slate-800">
                      {order.items.map(i => `${i.product_name} x${i.quantity}`).join(", ")}
                    </td>
                    <td className="px-4 py-3">
                      {associatedCust ? (
                        <span className="font-semibold text-slate-700">{associatedCust.name}</span>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">Walk-in Patron</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-amber-700 font-mono">₹{order.grand_total.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                        order.status === "Pending" ? "bg-amber-100 text-amber-800" :
                        order.status === "Preparing" ? "bg-blue-100 text-blue-700" :
                        order.status === "Ready" ? "bg-purple-100 text-purple-700" :
                        order.status === "Completed" ? "bg-green-100 text-green-700" :
                        "bg-slate-100 text-slate-700"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => {
                          setShowInvoicedOrder(order);
                          setInvoiceLookupId(order.id);
                        }}
                        className="bg-slate-800 hover:bg-slate-900 text-white px-2 py-1 rounded text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer uppercase transition-all"
                      >
                        <Printer className="w-3 h-3" /> View Invoice
                      </button>
                    </td>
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
