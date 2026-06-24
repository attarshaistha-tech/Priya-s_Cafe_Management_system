import React, { useState, useEffect } from "react";
import { 
  Coffee, 
  Users, 
  ShoppingBag, 
  Package, 
  TrendingUp, 
  Clock, 
  Briefcase, 
  Printer, 
  X,
  Lock,
  Unlock,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// --- Types & Sub-components for Operational Tabs ---
import { SimCustomer, SimProduct, SimOrder, SimInventoryItem, SimEmployee } from "./types";
import DashboardTab from "./components/DashboardTab";
import POSTab from "./components/POSTab";
import KitchenTab from "./components/KitchenTab";
import InventoryTab from "./components/InventoryTab";
import TeamTab from "./components/TeamTab";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "pos" | "kitchen" | "inventory" | "team">("pos");

  // --- Core Simulated Database State ---
  const [simCustomers, setSimCustomers] = useState<SimCustomer[]>([
    {
      id: "c1a89d71-55db-449e-b81b-5e3b8a36d90a",
      name: "Priya Sharma",
      phone_number: "9876543210",
      email: "priya.sharma@example.in",
      total_orders: 5,
      total_spending: 945.00,
      loyalty_points: 9,
      created_at: "2026-06-01T10:30:00Z"
    },
    {
      id: "b2d89d71-66db-449e-c81b-5e3b8a36d90b",
      name: "Rohan Deshmukh",
      phone_number: "9812345678",
      email: "rohan.desh@gmail.com",
      total_orders: 2,
      total_spending: 315.00,
      loyalty_points: 3,
      created_at: "2026-06-15T15:45:00Z"
    },
    {
      id: "a3c89d71-77db-449e-d81b-5e3b8a36d90c",
      name: "Aniket Rao",
      phone_number: "9765432109",
      email: null,
      total_orders: 0,
      total_spending: 0.00,
      loyalty_points: 0,
      created_at: "2026-06-20T09:12:00Z"
    }
  ]);

  const [simProducts, setSimProducts] = useState<SimProduct[]>([
    { id: 1, name: "Coffee", category: "beverage", price: 120.00, is_available: true, is_deleted: false },
    { id: 2, name: "Cappuccino", category: "beverage", price: 150.00, is_available: true, is_deleted: false },
    { id: 3, name: "Cold Coffee", category: "beverage", price: 140.00, is_available: true, is_deleted: false },
    { id: 4, name: "Tea", category: "beverage", price: 40.00, is_available: true, is_deleted: false },
    { id: 5, name: "Green Tea", category: "beverage", price: 50.00, is_available: true, is_deleted: false },
    { id: 6, name: "Sandwich", category: "food", price: 150.00, is_available: true, is_deleted: false },
    { id: 7, name: "Burger", category: "food", price: 180.00, is_available: true, is_deleted: false },
    { id: 8, name: "French Fries", category: "food", price: 100.00, is_available: true, is_deleted: false },
    { id: 9, name: "Brownie", category: "food", price: 90.00, is_available: true, is_deleted: false },
    { id: 10, name: "Cake", category: "food", price: 110.00, is_available: true, is_deleted: false }
  ]);

  const [simOrders, setSimOrders] = useState<SimOrder[]>([
    {
      id: 101,
      customer_id: "b2d89d71-66db-449e-c81b-5e3b8a36d90b",
      status: "Completed",
      subtotal: 300.00,
      gst_amount: 15.00,
      grand_total: 315.00,
      created_at: "2026-06-22T17:30:00Z",
      items: [
        { product_id: 1, product_name: "Coffee", quantity: 1, unit_price: 120.00 },
        { product_id: 7, product_name: "Burger", quantity: 1, unit_price: 180.00 }
      ]
    },
    {
      id: 102,
      customer_id: "c1a89d71-55db-449e-b81b-5e3b8a36d90a",
      status: "Preparing",
      subtotal: 230.00,
      gst_amount: 11.50,
      grand_total: 241.50,
      created_at: "2026-06-23T08:15:00Z",
      items: [
        { product_id: 3, product_name: "Cold Coffee", quantity: 1, unit_price: 140.00 },
        { product_id: 9, product_name: "Brownie", quantity: 1, unit_price: 90.00 }
      ]
    }
  ]);

  const [simInventory, setSimInventory] = useState<SimInventoryItem[]>([
    { id: 1, item_name: "Milk", quantity: 12.5, unit: "Litres", low_stock_limit: 5.0, supplier: "Krishna Dairy Ltd.", cost_price: 60.00 },
    { id: 2, item_name: "Coffee Beans", quantity: 4.8, unit: "Kgs", low_stock_limit: 1.5, supplier: "Chikmagalur Growers", cost_price: 450.00 },
    { id: 3, item_name: "Sugar", quantity: 8.0, unit: "Kgs", low_stock_limit: 2.0, supplier: "Uttam Sugar Mills", cost_price: 45.00 },
    { id: 4, item_name: "Tea Powder", quantity: 3.5, unit: "Kgs", low_stock_limit: 1.0, supplier: "Assam Valley Estate", cost_price: 280.00 },
    { id: 5, item_name: "Bread", quantity: 15, unit: "Packs", low_stock_limit: 4.0, supplier: "Modern Foods Corp.", cost_price: 35.00 },
    { id: 6, item_name: "Butter", quantity: 2.4, unit: "Kgs", low_stock_limit: 1.0, supplier: "Amul India", cost_price: 520.00 }
  ]);

  const [simEmployees, setSimEmployees] = useState<SimEmployee[]>([
    { id: 1, employee_id: "EMP-2026-01", name: "Priya Rao", role: "Admin", salary: 75000, joining_date: "2026-01-10", isClockedIn: true, lastClockInTime: new Date(Date.now() - 3.5 * 3600 * 1000).toISOString() },
    { id: 2, employee_id: "EMP-2026-02", name: "Ramesh Kumar", role: "Manager", salary: 42000, joining_date: "2026-02-15", isClockedIn: true, lastClockInTime: new Date(Date.now() - 1.2 * 3600 * 1000).toISOString() },
    { id: 3, employee_id: "EMP-2026-03", name: "Shashank Gowda", role: "Cashier", salary: 25000, joining_date: "2026-03-01", isClockedIn: false }
  ]);

  // --- State for active interactive widgets ---
  const [cartItems, setCartItems] = useState<{ product: SimProduct; quantity: number }[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
  const [searchPhone, setSearchPhone] = useState<string>("");
  const [invoiceLookupId, setInvoiceLookupId] = useState<number | null>(null);
  const [showInvoicedOrder, setShowInvoicedOrder] = useState<SimOrder | null>(null);

  // Form states for simulator
  const [newCustName, setNewCustName] = useState("");
  const [newCustPhone, setNewCustPhone] = useState("");
  const [newCustEmail, setNewCustEmail] = useState("");
  
  const [newMenuName, setNewMenuName] = useState("");
  const [newMenuCat, setNewMenuCat] = useState<"beverage" | "food">("beverage");
  const [newMenuPrice, setNewMenuPrice] = useState("");

  const [newEmpId, setNewEmpId] = useState("");
  const [newEmpName, setNewEmpName] = useState("");
  const [newEmpRole, setNewEmpRole] = useState<"Admin" | "Manager" | "Cashier">("Cashier");
  const [newEmpSalary, setNewEmpSalary] = useState("");

  const [refillItemId, setRefillItemId] = useState<number>(1);
  const [refillQty, setRefillQty] = useState<string>("");

  // --- Dashboard Privacy Password States ---
  const [isWorkspaceLaunched, setIsWorkspaceLaunched] = useState<boolean>(false);
  const [isDashboardUnlocked, setIsDashboardUnlocked] = useState<boolean>(false);
  const [dashboardPassword, setDashboardPassword] = useState<string>("");
  const [dashboardPasswordError, setDashboardPasswordError] = useState<string>("");

  // --- AI States ---
  const [salesForecast, setSalesForecast] = useState<{ month: string; sales: number }[] | null>(null);
  const [inventoryForecast, setInventoryForecast] = useState<string[] | null>(null);
  const [businessInsights, setBusinessInsights] = useState<string[] | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState<boolean>(false);

  // --- Live Simulation Real-time states ---
  const [isLiveSimOn, setIsLiveSimOn] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: "info" | "success" | "warning"; time: string }[]>([]);

  // Synchronize refs to read the latest states inside timers without restarting intervals
  const simCustomersRef = React.useRef(simCustomers);
  const simProductsRef = React.useRef(simProducts);
  const simInventoryRef = React.useRef(simInventory);
  const simOrdersRef = React.useRef(simOrders);

  useEffect(() => {
    simCustomersRef.current = simCustomers;
  }, [simCustomers]);

  useEffect(() => {
    simProductsRef.current = simProducts;
  }, [simProducts]);

  useEffect(() => {
    simInventoryRef.current = simInventory;
  }, [simInventory]);

  useEffect(() => {
    simOrdersRef.current = simOrders;
  }, [simOrders]);

  // Clock Ticker Effect
  useEffect(() => {
    const clockTimer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // Toast notifier
  const addNotification = (message: string, type: "info" | "success" | "warning" = "info") => {
    const id = `toast_${Math.random().toString(36).substring(2, 9)}`;
    const time = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setNotifications(prev => [...prev, { id, message, type, time }].slice(-5));
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  // Helper to trigger a live customer order
  const triggerLiveWalkInOrder = () => {
    const currentCustomers = simCustomersRef.current;
    const currentProducts = simProductsRef.current;
    const currentInventory = simInventoryRef.current;

    // Pick or create customer
    let customerId: string | null = null;
    let customerName = "Walk-in Patron";
    
    const useExisting = Math.random() < 0.6;
    if (useExisting && currentCustomers.length > 0) {
      const randomCust = currentCustomers[Math.floor(Math.random() * currentCustomers.length)];
      customerId = randomCust.id;
      customerName = randomCust.name;
    } else {
      const firstNames = ["Amit", "Siddharth", "Meera", "Vikram", "Anjali", "Sanjay", "Kiran", "Nisha", "Gaurav", "Divya"];
      const lastNames = ["Verma", "Sen", "Nair", "Malhotra", "Gupta", "Sharma", "Deshmukh", "Iyer", "Rao", "Joshi"];
      const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
      const phone = `9${Math.floor(100000000 + Math.random() * 900000000)}`;
      
      const newCust: SimCustomer = {
        id: `c_${Math.random().toString(36).substring(2, 9)}`,
        name,
        phone_number: phone,
        email: `${name.toLowerCase().replace(" ", ".")}@example.in`,
        total_orders: 0,
        total_spending: 0,
        loyalty_points: 0,
        created_at: new Date().toISOString()
      };
      
      setSimCustomers(prev => [...prev, newCust]);
      customerId = newCust.id;
      customerName = newCust.name;
    }

    // Pick 1 to 2 random products
    const availableProds = currentProducts.filter(p => !p.is_deleted && p.is_available);
    if (availableProds.length === 0) return;
    
    const numItems = Math.floor(Math.random() * 2) + 1;
    const selectedItems: { product: SimProduct; quantity: number }[] = [];
    
    for (let i = 0; i < numItems; i++) {
      const randProd = availableProds[Math.floor(Math.random() * availableProds.length)];
      const qty = Math.floor(Math.random() * 2) + 1;
      if (!selectedItems.find(item => item.product.id === randProd.id)) {
        selectedItems.push({ product: randProd, quantity: qty });
      }
    }

    // Recipe requirements
    const requiredIngredients: { [key: string]: number } = {};
    selectedItems.forEach(item => {
      const q = item.quantity;
      if (item.product.name === "Coffee") {
        requiredIngredients["Milk"] = (requiredIngredients["Milk"] || 0) + 0.20 * q;
        requiredIngredients["Coffee Beans"] = (requiredIngredients["Coffee Beans"] || 0) + 0.02 * q;
        requiredIngredients["Sugar"] = (requiredIngredients["Sugar"] || 0) + 0.015 * q;
      } else if (item.product.name === "Cappuccino") {
        requiredIngredients["Milk"] = (requiredIngredients["Milk"] || 0) + 0.25 * q;
        requiredIngredients["Coffee Beans"] = (requiredIngredients["Coffee Beans"] || 0) + 0.025 * q;
        requiredIngredients["Sugar"] = (requiredIngredients["Sugar"] || 0) + 0.015 * q;
      } else if (item.product.name === "Cold Coffee") {
        requiredIngredients["Milk"] = (requiredIngredients["Milk"] || 0) + 0.30 * q;
        requiredIngredients["Coffee Beans"] = (requiredIngredients["Coffee Beans"] || 0) + 0.02 * q;
        requiredIngredients["Sugar"] = (requiredIngredients["Sugar"] || 0) + 0.02 * q;
      } else if (item.product.name === "Tea") {
        requiredIngredients["Milk"] = (requiredIngredients["Milk"] || 0) + 0.10 * q;
        requiredIngredients["Tea Powder"] = (requiredIngredients["Tea Powder"] || 0) + 0.015 * q;
        requiredIngredients["Sugar"] = (requiredIngredients["Sugar"] || 0) + 0.015 * q;
      } else if (item.product.name === "Green Tea") {
        requiredIngredients["Tea Powder"] = (requiredIngredients["Tea Powder"] || 0) + 0.01 * q;
      } else if (item.product.name === "Sandwich") {
        requiredIngredients["Bread"] = (requiredIngredients["Bread"] || 0) + 1 * q;
        requiredIngredients["Butter"] = (requiredIngredients["Butter"] || 0) + 0.05 * q;
      } else if (item.product.name === "Burger") {
        requiredIngredients["Bread"] = (requiredIngredients["Bread"] || 0) + 1 * q;
        requiredIngredients["Butter"] = (requiredIngredients["Butter"] || 0) + 0.03 * q;
      }
    });

    let outOfStockIngredient = "";
    Object.keys(requiredIngredients).forEach(name => {
      const dbItem = currentInventory.find(item => item.item_name === name);
      if (dbItem && dbItem.quantity < requiredIngredients[name]) {
        outOfStockIngredient = name;
      }
    });

    if (outOfStockIngredient) {
      addNotification(`⚠️ Live order rejected! Out of stock: [${outOfStockIngredient}]`, "warning");
      return;
    }

    // Deduct stock
    setSimInventory(prev => prev.map(invItem => {
      const deductionNeeded = requiredIngredients[invItem.item_name] || 0;
      return {
        ...invItem,
        quantity: parseFloat((invItem.quantity - deductionNeeded).toFixed(3))
      };
    }));

    const subtotal = selectedItems.reduce((acc, itm) => acc + (itm.product.price * itm.quantity), 0);
    const gst = parseFloat((subtotal * 0.05).toFixed(2));
    const grand = parseFloat((subtotal + gst).toFixed(2));

    // Place order
    const nextId = Math.max(...simOrdersRef.current.map(o => o.id), 100) + 1;
    const itemsSummary = selectedItems.map(itm => `${itm.product.name} x${itm.quantity}`).join(", ");
    
    addNotification(`🔔 New Order #${nextId} received from ${customerName} (${itemsSummary})`, "info");
    
    const newOrder: SimOrder = {
      id: nextId,
      customer_id: customerId,
      status: "Pending",
      subtotal,
      gst_amount: gst,
      grand_total: grand,
      created_at: new Date().toISOString(),
      items: selectedItems.map(itm => ({
        product_id: itm.product.id,
        product_name: itm.product.name,
        quantity: itm.quantity,
        unit_price: itm.product.price
      }))
    };

    setSimOrders(prevOrders => [newOrder, ...prevOrders]);

    if (customerId) {
      setSimCustomers(prevCustomers => prevCustomers.map(cust => {
        if (cust.id === customerId) {
          return {
            ...cust,
            total_orders: cust.total_orders + 1,
            total_spending: parseFloat((cust.total_spending + grand).toFixed(2)),
            loyalty_points: cust.loyalty_points + Math.floor(grand / 100)
          };
        }
        return cust;
      }));
    }
  };

  // Automated Kitchen and Patron simulation loop
  useEffect(() => {
    if (!isLiveSimOn) return;

    const simLoop = setInterval(() => {
      // 1. Progress active orders (Pending -> Preparing -> Ready -> Completed)
      const currentOrders = simOrdersRef.current;
      const notificationsToTrigger: { message: string; type: "info" | "success" | "warning" }[] = [];

      const updatedOrders = currentOrders.map(order => {
        if (order.status === "Pending") {
          notificationsToTrigger.push({ message: `👨‍🍳 Chef started cooking Order #${order.id}`, type: "info" });
          return { ...order, status: "Preparing" as const };
        } else if (order.status === "Preparing") {
          if (Math.random() > 0.45) {
            notificationsToTrigger.push({ message: `☕ Order #${order.id} is ready for delivery!`, type: "success" });
            return { ...order, status: "Ready" as const };
          }
        } else if (order.status === "Ready") {
          if (Math.random() > 0.45) {
            notificationsToTrigger.push({ message: `✅ Order #${order.id} served & customer paid!`, type: "success" });
            return { ...order, status: "Completed" as const };
          }
        }
        return order;
      });

      // Update order state
      setSimOrders(updatedOrders);

      // Trigger notifications safely
      notificationsToTrigger.forEach(n => {
        addNotification(n.message, n.type);
      });

      // 2. Spawn a new order randomly (35% probability every 10 seconds)
      if (Math.random() < 0.35) {
        triggerLiveWalkInOrder();
      }

    }, 10000);

    return () => clearInterval(simLoop);
  }, [isLiveSimOn]);

  // Standard utility to handle copy
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
  };

  // Convert Indian Numbers to Writing words (for INR Invoicing)
  const numberToIndianWords = (price: number): string => {
    const units = [
      "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
      "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
    ];
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
    
    const amount = Math.floor(price);
    if (amount === 0) return "Zero Rupees Only";

    const convertLessThanThousand = (num: number): string => {
      let str = "";
      if (num >= 100) {
        str += units[Math.floor(num / 100)] + " Hundred ";
        num %= 100;
        if (num > 0) str += "and ";
      }
      if (num >= 20) {
        str += tens[Math.floor(num / 10)] + " ";
        num %= 10;
      }
      if (num > 0) {
        str += units[num] + " ";
      }
      return str;
    };

    let word = "";
    let temp = amount;

    // Lakhs logic for Indian receipts
    if (temp >= 100000) {
      word += convertLessThanThousand(Math.floor(temp / 100000)) + "Lakh ";
      temp %= 100000;
    }
    if (temp >= 1000) {
      word += convertLessThanThousand(Math.floor(temp / 1000)) + "Thousand ";
      temp %= 1000;
    }
    if (temp > 0) {
      word += convertLessThanThousand(temp);
    }
    
    return "Rupees " + word.trim() + " Only";
  };

  // Safe search normalization
  const handlePhoneLookup = () => {
    const cleaned = searchPhone.replace(/^(?:\+91|0)/, "").trim();
    const found = simCustomers.find(c => c.phone_number.includes(cleaned));
    if (found) {
      setSelectedCustomerId(found.id);
      alert(`Loyalty Account Found! Patron: ${found.name} (Balance: ₹${found.total_spending}, Points: ${found.loyalty_points})`);
    } else {
      alert("No customer found matching this phone prefix.");
    }
  };

  // Register Customer
  const registerCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName || !newCustPhone) return alert("Please fill Name and Phone.");
    // Normalize 10 digits
    const cleanedPhone = newCustPhone.replace(/^(?:\+91|0)/, "").trim();
    if (cleanedPhone.length !== 10 || !/^\d+$/.test(cleanedPhone)) {
      return alert("Invalid 10-digit Indian Mobile number!");
    }
    const duplicate = simCustomers.find(c => c.phone_number === cleanedPhone);
    if (duplicate) return alert(`Customer with phone ${cleanedPhone} is already registered!`);

    const newCust: SimCustomer = {
      id: `c_${Math.random().toString(36).substring(2, 9)}`,
      name: newCustName,
      phone_number: cleanedPhone,
      email: newCustEmail || null,
      total_orders: 0,
      total_spending: 0.00,
      loyalty_points: 0,
      created_at: new Date().toISOString()
    };

    setSimCustomers([...simCustomers, newCust]);
    setSelectedCustomerId(newCust.id);
    setNewCustName("");
    setNewCustPhone("");
    setNewCustEmail("");
    alert(`Successfully registered ${newCust.name}! Selected account.`);
  };

  // Add Product to Menu
  const addNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuName || !newMenuPrice) return alert("Fill out product fields.");
    const priceNum = parseFloat(newMenuPrice);
    if (isNaN(priceNum) || priceNum <= 0) return alert("Product price must be positive.");

    const newProd: SimProduct = {
      id: simProducts.length + 1,
      name: newMenuName,
      category: newMenuCat,
      price: priceNum,
      is_available: true,
      is_deleted: false
    };

    setSimProducts([...simProducts, newProd]);
    setNewMenuName("");
    setNewMenuPrice("");
    alert(`${newProd.name} successfully added to Menu list!`);
  };

  // Cart operations
  const addToCart = (product: SimProduct) => {
    if (!product.is_available) return alert("Item out of stock!");
    const existing = cartItems.find(item => item.product.id === product.id);
    if (existing) {
      setCartItems(cartItems.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCartItems([...cartItems, { product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: number) => {
    setCartItems(cartItems.filter(item => item.product.id !== productId));
  };

  // Subtotal, GST, and Total computations
  const getCartTotals = () => {
    const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const gst = parseFloat((subtotal * 0.05).toFixed(2));
    const grand = parseFloat((subtotal + gst).toFixed(2));
    return { subtotal, gst, grand };
  };

  // Create real-time checkout order (with decrementing recipes!)
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return alert("Cart is empty.");
    const { subtotal, gst, grand } = getCartTotals();

    const requiredIngredients: { [key: string]: number } = {};
    cartItems.forEach(item => {
      const q = item.quantity;
      if (item.product.name === "Coffee") {
        requiredIngredients["Milk"] = (requiredIngredients["Milk"] || 0) + 0.20 * q;
        requiredIngredients["Coffee Beans"] = (requiredIngredients["Coffee Beans"] || 0) + 0.02 * q;
        requiredIngredients["Sugar"] = (requiredIngredients["Sugar"] || 0) + 0.015 * q;
      } else if (item.product.name === "Cappuccino") {
        requiredIngredients["Milk"] = (requiredIngredients["Milk"] || 0) + 0.25 * q;
        requiredIngredients["Coffee Beans"] = (requiredIngredients["Coffee Beans"] || 0) + 0.025 * q;
        requiredIngredients["Sugar"] = (requiredIngredients["Sugar"] || 0) + 0.015 * q;
      } else if (item.product.name === "Cold Coffee") {
        requiredIngredients["Milk"] = (requiredIngredients["Milk"] || 0) + 0.30 * q;
        requiredIngredients["Coffee Beans"] = (requiredIngredients["Coffee Beans"] || 0) + 0.02 * q;
        requiredIngredients["Sugar"] = (requiredIngredients["Sugar"] || 0) + 0.02 * q;
      } else if (item.product.name === "Tea") {
        requiredIngredients["Milk"] = (requiredIngredients["Milk"] || 0) + 0.10 * q;
        requiredIngredients["Tea Powder"] = (requiredIngredients["Tea Powder"] || 0) + 0.015 * q;
        requiredIngredients["Sugar"] = (requiredIngredients["Sugar"] || 0) + 0.015 * q;
      } else if (item.product.name === "Green Tea") {
        requiredIngredients["Tea Powder"] = (requiredIngredients["Tea Powder"] || 0) + 0.01 * q;
      } else if (item.product.name === "Sandwich") {
        requiredIngredients["Bread"] = (requiredIngredients["Bread"] || 0) + 1 * q;
        requiredIngredients["Butter"] = (requiredIngredients["Butter"] || 0) + 0.05 * q;
      } else if (item.product.name === "Burger") {
        requiredIngredients["Bread"] = (requiredIngredients["Bread"] || 0) + 1 * q;
        requiredIngredients["Butter"] = (requiredIngredients["Butter"] || 0) + 0.03 * q;
      }
    });

    // Check if any ingredients have insufficient balances first!
    let outOfStockIngredient = "";
    Object.keys(requiredIngredients).forEach(name => {
      const dbItem = simInventory.find(item => item.item_name === name);
      if (dbItem && dbItem.quantity < requiredIngredients[name]) {
        outOfStockIngredient = name;
      }
    });

    if (outOfStockIngredient) {
      return alert(`Cannot cook order! Insufficient stock of raw ingredient: [${outOfStockIngredient}]. Please replenish stock first!`);
    }

    // Process deduction of raw elements
    setSimInventory(prev => prev.map(invItem => {
      const deductionNeeded = requiredIngredients[invItem.item_name] || 0;
      return {
        ...invItem,
        quantity: parseFloat((invItem.quantity - deductionNeeded).toFixed(3))
      };
    }));

    // Create unique order record
    const nextOrderId = Math.max(...simOrders.map(o => o.id)) + 1;
    const newOrder: SimOrder = {
      id: nextOrderId,
      customer_id: selectedCustomerId || null,
      status: "Pending",
      subtotal,
      gst_amount: gst,
      grand_total: grand,
      created_at: new Date().toISOString(),
      items: cartItems.map(item => ({
        product_id: item.product.id,
        product_name: item.product.name,
        quantity: item.quantity,
        unit_price: item.product.price
      }))
    };

    setSimOrders([newOrder, ...simOrders]);

    // Handle loyalty & metrics accumulators for customer
    if (selectedCustomerId) {
      setSimCustomers(simCustomers.map(cust => {
        if (cust.id === selectedCustomerId) {
          const spendingAdd = grand;
          const pointsAdd = Math.floor(grand / 100);
          return {
            ...cust,
            total_orders: cust.total_orders + 1,
            total_spending: parseFloat((cust.total_spending + spendingAdd).toFixed(2)),
            loyalty_points: cust.loyalty_points + pointsAdd
          };
        }
        return cust;
      }));
    }

    // Reset shopping cart structures
    setCartItems([]);
    alert(`Order #${nextOrderId} successfully registered! Kitchen briefed.`);
  };

  // Move order workflow status
  const updateOrderStatus = (id: number, status: SimOrder["status"]) => {
    setSimOrders(simOrders.map(o => o.id === id ? { ...o, status } : o));
  };

  // Refill Inventory Items
  const handleInventoryRefill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refillQty) return alert("Please specify replenishment quantity.");
    const refillVal = parseFloat(refillQty);
    if (isNaN(refillVal) || refillVal <= 0) return alert("Must refill with a positive quantity.");

    setSimInventory(prev => prev.map(item => {
      if (item.id === refillItemId) {
        return {
          ...item,
          quantity: parseFloat((item.quantity + refillVal).toFixed(2))
        };
      }
      return item;
    }));

    setRefillQty("");
    alert("Database stock successfully replenished!");
  };

  // Add Employee HR Entry
  const handleAddNewEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpId || !newEmpName || !newEmpSalary) return alert("Fill out all employee fields.");
    const salaryNum = parseFloat(newEmpSalary);
    if (isNaN(salaryNum) || salaryNum <= 0) return alert("Salary must be positive.");

    const newEmp: SimEmployee = {
      id: simEmployees.length + 1,
      employee_id: newEmpId,
      name: newEmpName,
      role: newEmpRole,
      salary: salaryNum,
      joining_date: new Date().toISOString().substring(0, 10),
      isClockedIn: false
    };

    setSimEmployees([...simEmployees, newEmp]);
    setNewEmpId("");
    setNewEmpName("");
    setNewEmpSalary("");
    alert(`Welcome ${newEmp.name} to Priya's Cafe Team! Record persists.`);
  };

  // Terminate employee
  const handleFireEmployee = (id: number) => {
    if (confirm("Are you sure you want to remove this employee and delete resources?")) {
      setSimEmployees(simEmployees.filter(e => e.id !== id));
    }
  };

  // Toggle Employee Clock In / Out
  const handleToggleClockIn = (id: number) => {
    setSimEmployees(prev => prev.map(emp => {
      if (emp.id === id) {
        const currentlyClockedIn = !emp.isClockedIn;
        const note = currentlyClockedIn 
          ? `🟢 Staff Clock-In: ${emp.name} (${emp.role}) is now on the floor!`
          : `🔴 Staff Clock-Out: ${emp.name} (${emp.role}) has left the floor.`;
        addNotification(note, currentlyClockedIn ? "success" : "info");
        
        return {
          ...emp,
          isClockedIn: currentlyClockedIn,
          lastClockInTime: currentlyClockedIn ? new Date().toISOString() : undefined
        };
      }
      return emp;
    }));
  };

  // Unlock operational dashboard with passcode
  const handleUnlockDashboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (dashboardPassword.trim() === "attar123") {
      setIsDashboardUnlocked(true);
      setDashboardPasswordError("");
      addNotification("🔓 Admin Panel unlocked successfully!", "success");
    } else {
      setDashboardPasswordError("Invalid password! Access Denied.");
      addNotification("⚠️ Failed Admin Panel access attempt!", "warning");
    }
  };

  // --- Aggregate Reports state selectors ---
  const activeCompletedOrders = simOrders.filter(o => o.status === "Completed");
  const totalCompletedOrdersCount = activeCompletedOrders.length;
  const simulatedRevenueTotal = activeCompletedOrders.reduce((acc, o) => acc + o.grand_total, 0);

  // Best selling items calculator
  const getSimBestSeller = (): string => {
    const counts: { [name: string]: number } = {};
    activeCompletedOrders.forEach(o => {
      o.items.forEach(itm => {
        counts[itm.product_name] = (counts[itm.product_name] || 0) + itm.quantity;
      });
    });
    let best = "None Completed";
    let max = 0;
    Object.keys(counts).forEach(name => {
      if (counts[name] > max) {
        max = counts[name];
        best = name;
      }
    });
    return max > 0 ? `${best} (${max} Sold)` : "No completed transactions";
  };

  // --- Mocking AI Analytics Pipelines ---
  const triggerAIFortune = () => {
    setIsLoadingAI(true);
    setTimeout(() => {
      setSalesForecast([
        { month: "Jan (Actual)", sales: 132000 },
        { month: "Feb (Actual)", sales: 141000 },
        { month: "Mar (Actual)", sales: 149000 },
        { month: "Apr (Actual)", sales: 155000 },
        { month: "May (Actual)", sales: 162000 },
        { month: "Jun (Actual)", sales: 168000 },
        { month: "Jul (AI Expected)", sales: 175400 }
      ]);

      setInventoryForecast([
        "Predicted Milk Required next 7 days: 138.5 Litres (Target: Order 150L delivery packet)",
        "Predicted Coffee Beans Required next 7 days: 12.08 Kgs (Secure 15Kgs pack tomorrow)",
        "Bread supply forecast: 25 packs needed (Sandwich sales trend increased on rainy days)"
      ]);

      setBusinessInsights([
        `Beverages contribute ~38% of total cafe income. Best performing SKU: "${getSimBestSeller().split(' ')[0]}".`,
        "Cafe peak times: Daily customer logs trace ordering peaks heavily between 5:30 PM and 8:15 PM.",
        "Brownie sales spike 20% on Saturdays. Recommendation: Run Saturday Coffee + Brownie combo pricing! ",
        "Low Stock Alerts active: Milk is monitored at strict 5 Litre floor. Order alerts fired synchronously."
      ]);

      setIsLoadingAI(false);
    }, 1200);
  };

  if (!isWorkspaceLaunched) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col selection:bg-amber-100 selection:text-amber-900">
        {/* Landing Page Header */}
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-40 shrink-0 shadow-xs flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-amber-600/20">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-slate-800 tracking-wider uppercase">Priya's Cafe</h1>
              <p className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">Enterprise Management Suite</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Live System Online</span>
            </div>
            <button
              onClick={() => {
                setIsWorkspaceLaunched(true);
                setActiveTab("pos");
                addNotification("⚡ Workspace initialized successfully!", "success");
              }}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-md transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              Launch Workspace <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <div className="relative overflow-hidden bg-white border-b border-slate-100 py-16 px-6 sm:px-12">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-amber-50 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-slate-100 rounded-full blur-3xl opacity-60"></div>

          <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold uppercase tracking-widest rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" /> Next-Gen Cafe ERP v2.6
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Priya's Cafe <span className="text-amber-600 bg-gradient-to-r from-amber-600 to-amber-755 bg-clip-text">Management & ERP</span> Suite
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              A high-fidelity administrative terminal designed exclusively to streamline day-to-day cafe sales, track instant order fulfillments, monitor stockroom inventories, coordinate active staff, and extract business diagnostics.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-3">
              <button
                onClick={() => {
                  setIsWorkspaceLaunched(true);
                  setActiveTab("pos");
                  addNotification("⚡ Workspace initialized successfully!", "success");
                }}
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-950 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-slate-900/15 transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                Launch Operations Console 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => {
                  setIsWorkspaceLaunched(true);
                  setActiveTab("dashboard");
                  addNotification("🔑 Admin authentication panel ready.", "info");
                }}
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 font-bold px-8 py-3.5 rounded-xl border border-slate-200 hover:border-slate-300 shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4 text-amber-600" />
                Direct Admin Panel Access
              </button>
            </div>

            {/* Live Stats Ticker */}
            <div className="pt-10 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto text-left">
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Active Staff</span>
                <span className="text-2xl font-black text-slate-800 font-mono flex items-baseline gap-1 mt-1">
                  {simEmployees.filter(e => e.isClockedIn).length} <span className="text-xs font-semibold text-emerald-600">On Floor</span>
                </span>
              </div>
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Happy Patrons</span>
                <span className="text-2xl font-black text-slate-800 font-mono flex items-baseline gap-1 mt-1">
                  {simCustomers.length} <span className="text-xs font-semibold text-amber-600">Registered</span>
                </span>
              </div>
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Inventory Stocks</span>
                <span className="text-2xl font-black text-slate-800 font-mono flex items-baseline gap-1 mt-1">
                  {simInventory.length} <span className="text-xs font-semibold text-slate-500">Tracked</span>
                </span>
              </div>
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Completed Orders</span>
                <span className="text-2xl font-black text-slate-800 font-mono flex items-baseline gap-1 mt-1">
                  {simOrders.filter(o => o.status === "Completed").length} <span className="text-xs font-semibold text-amber-600 font-bold">Bills</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Modules Cards */}
        <div className="max-w-7xl mx-auto p-6 sm:p-12 space-y-8 flex-1">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-slate-900">Interactive Workspace Modules</h3>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Ready to deploy and automate your workflow</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Module 1: POS */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md hover:border-slate-300 transition-all group flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">POS Billing Terminal</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Fast order entries for walk-in patrons. Select item modifiers, view real-time tax tallies, register and lookup phone numbers to trigger loyalty points automatically.
                </p>
              </div>
              <button 
                onClick={() => {
                  setIsWorkspaceLaunched(true);
                  setActiveTab("pos");
                  addNotification("⚡ POS terminal ready for billing.", "success");
                }}
                className="mt-5 text-[11px] font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1 cursor-pointer"
              >
                Launch POS <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Module 2: Kitchen Queue */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md hover:border-slate-300 transition-all group flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                  <Coffee className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors">Kitchen Display KDS</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Real-time ticket display for chefs. Color-coded timers flag overdue prepare items. Trigger completion state that updates billing invoices simultaneously.
                </p>
              </div>
              <button 
                onClick={() => {
                  setIsWorkspaceLaunched(true);
                  setActiveTab("kitchen");
                  addNotification("🍳 Kitchen display panel active.", "success");
                }}
                className="mt-5 text-[11px] font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 cursor-pointer"
              >
                Launch Kitchen Queue <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Module 3: Inventory */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md hover:border-slate-300 transition-all group flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                  <Package className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-emerald-600 transition-colors">Stockroom Inventory</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Dynamic monitoring of raw materials like milk, coffee beans, sugar and syrup. Set low-threshold automatic warning alerts and perform quick-stock refills.
                </p>
              </div>
              <button 
                onClick={() => {
                  setIsWorkspaceLaunched(true);
                  setActiveTab("inventory");
                  addNotification("📦 Stockroom panel synchronized.", "success");
                }}
                className="mt-5 text-[11px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer"
              >
                Inspect Inventory <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Module 4: Team Directory */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:shadow-md hover:border-slate-300 transition-all group flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-rose-600 transition-colors">Patrons & Staff Directory</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Log active employee clock-in hours and verify on-floor status. Review comprehensive payroll directories, register new workers, and check the customer CRM directory.
                </p>
              </div>
              <button 
                onClick={() => {
                  setIsWorkspaceLaunched(true);
                  setActiveTab("team");
                  addNotification("👥 Staff and Customer directories loaded.", "success");
                }}
                className="mt-5 text-[11px] font-bold text-rose-700 hover:text-rose-900 flex items-center gap-1 cursor-pointer"
              >
                Manage Staff Roster <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Module 5: Admin Panel */}
            <div className="bg-white rounded-2xl border border-amber-200 p-6 shadow-xs hover:shadow-md hover:border-amber-300 transition-all group flex flex-col justify-between relative overflow-hidden md:col-span-2 lg:col-span-1">
              <div className="absolute top-0 right-0 bg-amber-500 text-white text-[9px] uppercase font-black px-2.5 py-1 tracking-wider rounded-bl-xl">
                Secured
              </div>
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center font-bold">
                  <Lock className="w-5 h-5 animate-pulse" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">🔒 Secured Admin Panel</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Guarded manager panel featuring revenue summaries, custom pricing rules, sales forecasting metrics, and advanced AI-powered inventory recommendations.
                </p>
              </div>
              <button 
                onClick={() => {
                  setIsWorkspaceLaunched(true);
                  setActiveTab("dashboard");
                  addNotification("🔑 Please authenticate to access Admin Panel.", "info");
                }}
                className="mt-5 text-[11px] font-bold text-amber-700 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
              >
                Access Admin Suite <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-8 px-6 text-center text-xs mt-auto border-t border-slate-800">
          <div className="max-w-4xl mx-auto space-y-2">
            <p className="font-bold text-slate-300">Priya's Cafe ERP & Management Workspace • India (₹)</p>
            <p className="text-slate-500">Designed with desktop precision and rich automation modules. System is live and ready.</p>
          </div>
        </footer>

        {/* Floating Toast Notification slides */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-full max-w-xs pointer-events-none">
          <AnimatePresence>
            {notifications.map(toast => (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
                className={`p-4 rounded-xl shadow-lg border text-xs font-medium flex items-start gap-3 pointer-events-auto backdrop-blur-md ${
                  toast.type === "success" 
                    ? "bg-emerald-900/95 border-emerald-800 text-emerald-100" 
                    : toast.type === "warning"
                    ? "bg-amber-900/95 border-amber-800 text-amber-100"
                    : "bg-slate-900/95 border-slate-800 text-slate-100"
                }`}
              >
                <div className="flex-1">
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-bold tracking-tight">{toast.message}</p>
                    <span className="text-[9px] text-slate-400 font-mono shrink-0">{toast.time}</span>
                  </div>
                </div>
                <button
                  onClick={() => setNotifications(prev => prev.filter(n => n.id !== toast.id))}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col selection:bg-amber-100 selection:text-amber-900">
      
      {/* HEADER BAR */}
      <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-40 shrink-0 shadow-xs flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setIsWorkspaceLaunched(false);
              addNotification("🏠 Returned to Portal Home", "info");
            }}
            className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-amber-600/20 hover:rotate-12 transition-all duration-300 cursor-pointer text-center"
            title="Return to Portal Home"
          >
            <Coffee className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold leading-none text-slate-900 flex items-center gap-2">
              Priya's Cafe
              <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                India (₹)
              </span>
              <button
                onClick={() => {
                  setIsWorkspaceLaunched(false);
                  addNotification("🏠 Returned to Portal Home", "info");
                }}
                className="text-[10px] bg-slate-100 text-slate-600 hover:bg-slate-200 font-bold px-2.5 py-1 rounded-lg transition-all ml-1 cursor-pointer border border-slate-200"
              >
                ← Portal Home
              </button>
            </h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mt-0.5">
              Management System • Live Cafe Dashboard
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 text-xs font-mono text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg hidden md:flex">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
              <span>{currentTime.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} • {currentTime.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
            </div>
            <div className="w-px h-3 bg-slate-300" />
            <div className="flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-slate-400" />
              <span>Manager Portal Suite</span>
            </div>
          </div>
          
          <button
            onClick={() => {
              setActiveTab("dashboard");
              addNotification("🔑 Switched to Admin Panel! Please authenticate.", "info");
            }}
            className={`flex items-center gap-3 p-1.5 px-3 rounded-xl border transition-all cursor-pointer ${
              activeTab === "dashboard"
                ? "bg-amber-50 border-amber-300 text-amber-900 shadow-sm"
                : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
            }`}
          >
            <div className="flex flex-col items-end text-right">
              <span className="text-xs font-bold flex items-center gap-1">
                {isDashboardUnlocked ? <Unlock className="w-3 h-3 text-emerald-600" /> : <Lock className="w-3 h-3 text-amber-600" />}
                Admin Panel
              </span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                isDashboardUnlocked ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
              }`}>
                {isDashboardUnlocked ? "Unlocked" : "Locked"}
              </span>
            </div>
            <div className={`h-8 w-8 rounded-full border-2 shadow-xs flex items-center justify-center font-bold text-xs ${
              activeTab === "dashboard" ? "bg-amber-600 text-white border-amber-400" : "bg-slate-200 text-slate-700 border-white"
            }`}>
              AD
            </div>
          </button>
        </div>
      </header>

      {/* PRIMARY NAVIGATION TABS */}
      <nav className="bg-slate-900 sticky top-[64px] z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto">
          <button
            onClick={() => setActiveTab("pos")}
            id="tab-pos-btn"
            className={`py-4 px-5 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "pos"
                ? "border-amber-500 text-amber-500 bg-slate-800/40"
                : "border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/20"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            POS Checkout Register
          </button>

          <button
            onClick={() => setActiveTab("kitchen")}
            id="tab-kitchen-btn"
            className={`py-4 px-5 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "kitchen"
                ? "border-amber-500 text-amber-500 bg-slate-800/40"
                : "border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/20"
            }`}
          >
            <Coffee className="w-3.5 h-3.5 font-bold" />
            Kitchen Order Queue
          </button>

          <button
            onClick={() => setActiveTab("inventory")}
            id="tab-inventory-btn"
            className={`py-4 px-5 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "inventory"
                ? "border-amber-500 text-amber-500 bg-slate-800/40"
                : "border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/20"
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            Stockroom Inventory
          </button>

          <button
            onClick={() => setActiveTab("team")}
            id="tab-team-btn"
            className={`py-4 px-5 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "team"
                ? "border-amber-500 text-amber-500 bg-slate-800/40"
                : "border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/20"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Patrons & Staff Directory
          </button>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl w-full mx-auto p-4 flex-1 flex flex-col gap-6">
        
        {activeTab === "dashboard" && (
          !isDashboardUnlocked ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-md max-w-md w-full mx-auto my-12 text-center space-y-5 animate-fade-in">
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-600 border border-amber-100">
                <Lock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-800">Admin Panel Secured</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  This panel displays real-time operational revenue records, inventory forecasting metrics, and staff payroll directories. Enter security PIN code to continue.
                </p>
              </div>
              <form onSubmit={handleUnlockDashboard} className="space-y-3 pt-2">
                <div>
                  <input
                    type="password"
                    placeholder="Enter Security PIN Code"
                    value={dashboardPassword}
                    onChange={(e) => {
                      setDashboardPassword(e.target.value);
                      setDashboardPasswordError("");
                    }}
                    className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-xl text-center font-bold tracking-widest focus:outline-none focus:border-amber-600 focus:bg-white transition-all font-mono shadow-inner text-slate-700"
                  />
                  {dashboardPasswordError && (
                    <span className="text-[10px] text-red-500 font-bold block mt-1.5 animate-pulse">
                      {dashboardPasswordError}
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-950 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
                >
                  <Unlock className="w-3.5 h-3.5" /> Verify & Access Panel
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-amber-50/80 border border-amber-200 p-3 rounded-xl shadow-2xs">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                  </span>
                  <span className="text-xs font-bold text-amber-900">
                    Active Admin Session (Unlocked)
                  </span>
                </div>
                <button
                  onClick={() => {
                    setIsDashboardUnlocked(false);
                    setDashboardPassword("");
                    addNotification("🔒 Admin Panel locked for privacy.", "info");
                  }}
                  className="text-[10px] bg-amber-600 hover:bg-amber-700 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer uppercase tracking-wider transition-all shadow-2xs"
                >
                  Lock Panel
                </button>
              </div>
              <DashboardTab
                isLiveSimOn={isLiveSimOn}
                setIsLiveSimOn={setIsLiveSimOn}
                triggerLiveWalkInOrder={triggerLiveWalkInOrder}
                simulatedRevenueTotal={simulatedRevenueTotal}
                simOrders={simOrders}
                simInventory={simInventory}
                totalCompletedOrdersCount={totalCompletedOrdersCount}
                getSimBestSeller={getSimBestSeller}
                notifications={notifications}
                triggerAIFortune={triggerAIFortune}
                isLoadingAI={isLoadingAI}
                salesForecast={salesForecast}
                inventoryForecast={inventoryForecast}
                businessInsights={businessInsights}
              />
            </div>
          )
        )}

        {activeTab === "pos" && (
          <POSTab
            simProducts={simProducts}
            addToCart={addToCart}
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            getCartTotals={getCartTotals}
            handlePlaceOrder={handlePlaceOrder}
            simCustomers={simCustomers}
            selectedCustomerId={selectedCustomerId}
            setSelectedCustomerId={setSelectedCustomerId}
            searchPhone={searchPhone}
            setSearchPhone={setSearchPhone}
            handlePhoneLookup={handlePhoneLookup}
            addNewProduct={addNewProduct}
            newMenuName={newMenuName}
            setNewMenuName={setNewMenuName}
            newMenuCat={newMenuCat}
            setNewMenuCat={setNewMenuCat}
            newMenuPrice={newMenuPrice}
            setNewMenuPrice={setNewMenuPrice}
            simOrders={simOrders}
            setShowInvoicedOrder={setShowInvoicedOrder}
            setInvoiceLookupId={setInvoiceLookupId}
          />
        )}

        {activeTab === "kitchen" && (
          <KitchenTab
            simOrders={simOrders}
            simCustomers={simCustomers}
            updateOrderStatus={updateOrderStatus}
            setShowInvoicedOrder={setShowInvoicedOrder}
            setInvoiceLookupId={setInvoiceLookupId}
          />
        )}

        {activeTab === "inventory" && (
          <InventoryTab
            simInventory={simInventory}
            handleInventoryRefill={handleInventoryRefill}
            refillItemId={refillItemId}
            setRefillItemId={setRefillItemId}
            refillQty={refillQty}
            setRefillQty={setRefillQty}
          />
        )}

        {activeTab === "team" && (
          <TeamTab
            simCustomers={simCustomers}
            registerCustomer={registerCustomer}
            newCustName={newCustName}
            setNewCustName={setNewCustName}
            newCustPhone={newCustPhone}
            setNewCustPhone={setNewCustPhone}
            newCustEmail={newCustEmail}
            setNewCustEmail={setNewCustEmail}
            simEmployees={simEmployees}
            handleFireEmployee={handleFireEmployee}
            handleAddNewEmployee={handleAddNewEmployee}
            newEmpId={newEmpId}
            setNewEmpId={setNewEmpId}
            newEmpName={newEmpName}
            setNewEmpName={setNewEmpName}
            newEmpRole={newEmpRole}
            setNewEmpRole={setNewEmpRole}
            newEmpSalary={newEmpSalary}
            setNewEmpSalary={setNewEmpSalary}
            handleToggleClockIn={handleToggleClockIn}
            currentTime={currentTime}
          />
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="text-xs text-slate-500 font-mono">
            Designed for Student Project Submissions & Final Year Python Developer Interviews • GSTIN Checked Config: 27AAAAA1111A1Z1
          </p>
          <p className="text-[10px] text-slate-400 leading-normal">
            No actual external server connections are launched in this single-view preview container. Inter-operational registers run on client states.
          </p>
        </div>
      </footer>

      {/* GLOBAL TAX INVOICE PRINT-STYLE COMPLIANT MODAL */}
      <AnimatePresence>
        {showInvoicedOrder && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white max-w-md w-full rounded-2xl shadow-2xl p-6 relative flex flex-col justify-between border border-slate-200"
            >
              <button 
                onClick={() => setShowInvoicedOrder(null)}
                className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full p-1.5 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Printable receipt canvas */}
              <div className="font-mono text-xs text-slate-800 space-y-4 pt-4 select-all">
                <div className="text-center font-bold">
                  <span className="text-base tracking-tight uppercase block">Priya's Cafe</span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-1">GSTIN: 27AAAAA1111A1Z1</span>
                  <span className="text-[10px] text-slate-500 block">Koregaon Park, Pune, Maharashtra</span>
                </div>

                <div className="border-y border-dashed border-slate-300 py-2 space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span>Invoice: INV-2026-{showInvoicedOrder.id}</span>
                    <span>Date: {showInvoicedOrder.created_at.substring(0, 10)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Cashier Desk: Shashank G</span>
                    <span>Time: {showInvoicedOrder.created_at.substring(11, 19)}</span>
                  </div>
                  {simCustomers.find(c => c.id === showInvoicedOrder.customer_id) && (
                    <div className="border-t border-slate-200 pt-1 mt-1 font-bold">
                      <span>Patron: {simCustomers.find(c => c.id === showInvoicedOrder.customer_id)?.name}</span>
                      <span className="block text-[10px] text-slate-500 font-normal">
                        Registered Mobile lookup ID: +91 {simCustomers.find(c => c.id === showInvoicedOrder.customer_id)?.phone_number}
                      </span>
                    </div>
                  )}
                </div>

                {/* Items Columns */}
                <div>
                  <div className="flex justify-between font-bold border-b border-dashed border-slate-300 pb-1.5 text-slate-600">
                    <span>Particulars SKU</span>
                    <div className="flex gap-4">
                      <span>Qty</span>
                      <span>Rate</span>
                      <span>Total</span>
                    </div>
                  </div>
                  <div className="divide-y divide-dashed divide-slate-200 pt-1.5 space-y-1">
                    {showInvoicedOrder.items.map((itm, i) => (
                      <div key={i} className="flex justify-between py-1 text-[11px]">
                        <span className="font-bold truncate max-w-[150px]">{itm.product_name}</span>
                        <div className="flex gap-4">
                          <span>{itm.quantity}</span>
                          <span>{itm.unit_price}</span>
                          <span>{(itm.unit_price * itm.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tax Split Summary */}
                <div className="border-t border-dashed border-slate-300 pt-2 space-y-1 leading-normal text-[11px]">
                  <div className="flex justify-between">
                    <span>Taxable Subtotal:</span>
                    <span>₹{showInvoicedOrder.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>CGST @ 2.5% split:</span>
                    <span>₹{(showInvoicedOrder.gst_amount / 2).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>SGST @ 2.5% split:</span>
                    <span>₹{(showInvoicedOrder.gst_amount / 2).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold font-mono text-xs scale-y-105 border-t border-dashed border-slate-300 pt-2 text-amber-900">
                    <span>GRAND TOTAL PAID:</span>
                    <span>₹{showInvoicedOrder.grand_total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Writing total words */}
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-[10px] text-slate-600 leading-tight">
                  <span className="font-bold block uppercase mb-1">Rupees in words (Indian accounting):</span>
                  {numberToIndianWords(showInvoicedOrder.grand_total)}
                </div>

                <div className="text-center text-[10px] text-slate-500 uppercase tracking-widest pt-4">
                  --- Thank You! Visit Again ---
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <button
                  onClick={() => alert("Simulating local POS thermal printer receipt routing...")}
                  className="flex-1 bg-slate-800 text-white font-medium py-2 rounded-xl text-xs hover:bg-slate-900 flex justify-center items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5" /> Thermal Print ticket
                </button>
                <button
                  onClick={() => {
                    handleCopy(JSON.stringify({
                      cafe_name: "Priya's Cafe",
                      gstin: "27AAAAA1111A1Z1",
                      invoice_number: `INV-2026-${showInvoicedOrder.id}`,
                      grand_total: showInvoicedOrder.grand_total,
                      items: showInvoicedOrder.items
                    }, null, 2), "invoice_raw");
                    alert("JSON invoice layout copied to clipboard!");
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 py-2 px-3 rounded-xl text-xs cursor-pointer flex items-center justify-center"
                >
                  Copy JSON API
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING REAL-TIME SYSTEM TOAST STACK */}
      <div className="fixed bottom-6 right-6 z-50 space-y-2.5 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {notifications.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
              className={`p-4 rounded-xl shadow-lg border text-xs font-medium flex items-start gap-3 pointer-events-auto backdrop-blur-md ${
                toast.type === "success" 
                  ? "bg-emerald-900/95 border-emerald-800 text-emerald-100" 
                  : toast.type === "warning"
                  ? "bg-amber-900/95 border-amber-800 text-amber-100"
                  : "bg-slate-900/95 border-slate-800 text-slate-100"
              }`}
            >
              <div className="flex-1">
                <div className="flex justify-between items-start gap-2">
                  <p className="font-bold tracking-tight">{toast.message}</p>
                  <span className="text-[9px] text-slate-400 font-mono shrink-0">{toast.time}</span>
                </div>
              </div>
              <button
                onClick={() => setNotifications(prev => prev.filter(n => n.id !== toast.id))}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
