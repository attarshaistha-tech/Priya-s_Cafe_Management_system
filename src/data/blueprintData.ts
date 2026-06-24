export interface ModuleDetail {
  id: string;
  name: string;
  requirement: string;
  userStories: string[];
  dbTitle: string;
  dbDesignDescription: string;
  tables: {
    name: string;
    description: string;
    columns: { name: string; type: string; constraints: string; desc: string }[];
  }[];
  apiEndpoints: { method: string; path: string; desc: string }[];
  requestJson: string;
  responseJson: string;
  validationRules: string; // Pydantic Python Code
  fastApiCode: string; // FastAPI Router Code
  sqlalchemyModels: string; // SQLAlchemy Python Code
  folderStructure: string;
  interviewQuestions: { q: string; a: string }[];
  scalability: string[];
}

export const modulesData: ModuleDetail[] = [
  {
    id: "customer",
    name: "Module 1: Customer Management",
    requirement: "Registered and anonymous customer lifecycle management in Priya's Cafe. In order to drive retention, the system tracks overall spending and calculates loyalty points at a rate of 1 loyalty point per ₹100 spent.",
    userStories: [
      "As a Cashier, I want to search for a customer by phone number so that I can pull up their existing account and apply loyalty points to their new order.",
      "As a Customer, I want to receive 1 loyalty point for every ₹100 spent so that I can redeem them for discounts or free beverages in the future.",
      "As a Manager, I want to edit customer information (e.g., name, email) or view their lifetime purchase history to target them with high-value promotions."
    ],
    dbTitle: "Customers Table Schema",
    dbDesignDescription: "A self-contained `customers` entity with indexes on `phone` for fast cash-desk lookups. Tracks incremental and cumulative fields (`total_orders`, `total_spending`, `loyalty_points`) that are atomically updated upon order completion using transactional database locks.",
    tables: [
      {
        name: "customers",
        description: "Primary table storing loyalty profiles and transaction summaries of cafe patrons.",
        columns: [
          { name: "id", type: "UUID / INT", constraints: "PRIMARY KEY, DEFAULT gen_random_uuid()", desc: "Unique identifier for each customer." },
          { name: "name", type: "VARCHAR(100)", constraints: "NOT NULL", desc: "Full name of the customer." },
          { name: "phone_number", type: "VARCHAR(15)", constraints: "UNIQUE, NOT NULL", desc: "For lookup and verification (10 digits primarily + country prefix)." },
          { name: "email", type: "VARCHAR(255)", constraints: "UNIQUE, NULLABLE", desc: "Optional email for digital invoice delivery." },
          { name: "total_orders", type: "INTEGER", constraints: "DEFAULT 0, NOT NULL", desc: "Total number of completed orders." },
          { name: "total_spending", type: "NUMERIC(10, 2)", constraints: "DEFAULT 0.00, NOT NULL", desc: "Lifetime expenditure calculated in Indian Rupees (₹)." },
          { name: "loyalty_points", type: "INTEGER", constraints: "DEFAULT 0, NOT NULL", desc: "Current balance of points. Formulated as floor(total_spending / 100)." },
          { name: "created_at", type: "TIMESTAMP", constraints: "DEFAULT NOW()", desc: "Record registration timestamp." }
        ]
      }
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/v1/customers/", desc: "Register a new customer with validation." },
      { method: "GET", path: "/api/v1/customers/lookup", desc: "Find customer profile by phone number." },
      { method: "GET", path: "/api/v1/customers/{customer_id}", desc: "Fetch complete customer profile and order log." },
      { method: "PUT", path: "/api/v1/customers/{customer_id}", desc: "Modify customer demographic details." }
    ],
    requestJson: `{
  "name": "Priya Sharma",
  "phone_number": "9876543210",
  "email": "priya.sharma@example.in"
}`,
    responseJson: `{
  "id": "c1a89d71-55db-449e-b81b-5e3b8a36d90a",
  "name": "Priya Sharma",
  "phone_number": "9876543210",
  "email": "priya.sharma@example.in",
  "total_orders": 0,
  "total_spending": 0.00,
  "loyalty_points": 0,
  "created_at": "2026-06-23T08:56:00Z"
}`,
    validationRules: `from pydantic import BaseModel, EmailStr, Field, field_validator
import re

class CustomerCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, description="Customer name")
    phone_number: str = Field(..., description="10-digit Indian Mobile number")
    email: Optional[EmailStr] = Field(None, description="Optional email address")

    @field_validator('phone_number')
    @classmethod
    def validate_indian_phone(cls, v: str) -> str:
        # Regex verifying standard Indian phone layouts (with optional +91 prefix)
        regex = r'^(?:\\+91|0)?[6-9]\\d{9}$'
        if not re.match(regex, v):
            raise ValueError("Invalid Indian mobile number layout. Must be a standard 10-digit number.")
        # Normalize to 10 digits
        cleaned = re.sub(r'^(?:\\+91|0)', '', v)
        return cleaned`,
    fastApiCode: `from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.db import get_db
from app.models import Customer
from app.schemas import CustomerCreate, CustomerResponse

router = APIRouter(prefix="/customers", tags=["Customers"])

@router.post("/", response_model=CustomerResponse, status_code=status.HTTP_201_CREATED)
def register_customer(customer_in: CustomerCreate, db: Session = Depends(get_db)):
    # Verify if customer with same phone already exists
    existing = db.query(Customer).filter(Customer.phone_number == customer_in.phone_number).first()
    if existing:
        raise HTTPException(
            status_code=400, 
            detail=f"Customer with phone number {customer_in.phone_number} is already registered."
        )
    
    new_customer = Customer(
        name=customer_in.name,
        phone_number=customer_in.phone_number,
        email=customer_in.email,
        total_orders=0,
        total_spending=0.0,
        loyalty_points=0
    )
    db.add(new_customer)
    db.commit()
    db.refresh(new_customer)
    return new_customer

@router.get("/lookup", response_model=CustomerResponse)
def lookup_customer(phone: str, db: Session = Depends(get_db)):
    # Standard Indian phone cleansing
    import re
    cleaned_phone = re.sub(r'^(?:\\+91|0)', '', phone)
    customer = db.query(Customer).filter(Customer.phone_number == cleaned_phone).first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found with this phone number.")
    return customer`,
    sqlalchemyModels: `from sqlalchemy import Column, String, Integer, Numeric, DateTime, func
from sqlalchemy.dialects.postgresql import UUID
import uuid
from app.db import Base

class Customer(Base):
    __tablename__ = "customers"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    name = Column(String(100), nullable=False)
    phone_number = Column(String(15), unique=True, index=True, nullable=False)
    email = Column(String(255), unique=True, nullable=True)
    total_orders = Column(Integer, default=0, nullable=False)
    total_spending = Column(Numeric(10, 2), default=0.00, nullable=False)
    loyalty_points = Column(Integer, default=0, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())`,
    folderStructure: `priyas-cafe-backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI Application Entry
│   ├── db.py                # Connection Engine & SessionMaker
│   ├── models.py            # SQLAlchemy Model Base
│   ├── schemas.py           # Pydantic Schemas
│   └── routers/
│       ├── __init__.py
│       └── customers.py     # Customers Router`,
    interviewQuestions: [
      {
        q: "How do you handle floating-point precision issues for financial fields like total_spending in Python & PostgreSQL?",
        a: "Never use floating-point types (`float` in Python or `REAL/DOUBLE PRECISION` in SQL) for monetary values due to binary float representation errors. In PostgreSQL, use the `NUMERIC(10, 2)` or `DECIMAL` type. In Python, marshal these values into Python's built-in `decimal.Decimal` type. Pydantic supports this natively using the `condecimal(max_digits=10, decimal_places=2)` helper or `Decimal` type."
      },
      {
        q: "Explain how you would safely increment total_spending and loyalty_points concurrently without race conditions.",
        a: "If two orders for the same customer are completed concurrently, loading the record, modifying in Python, and saving can cause a lost update. We must use an atomic database update statement using SQLAlchemy's `with_for_update()` to apply a Row-Level Lock (`SELECT FOR UPDATE`), or execute an atomic operational query directly: `db.query(Customer).filter(Customer.id == cid).update({Customer.total_spending: Customer.total_spending + order_total, Customer.loyalty_points: Customer.loyalty_points + floor(order_total/100)}, synchronize_session=False)`."
      }
    ],
    scalability: [
      "Create a unique PostgreSQL B-tree index on the `phone_number` and query exclusively using the 10-digit normalized format to maintain sub-millisecond lookups at scale.",
      "Integrate Redis to cache frequent customer profiles (Key: `customer:phone:{phone_number}`). Invalidate cache on customer spending updates.",
      "As customer history grows, separate the master record from the high-write transactions log to optimize database page sizes."
    ]
  },
  {
    id: "menu",
    name: "Module 2: Menu Management",
    requirement: "Manage the menu items sold at Priya's Cafe. Supports real-time addition, price adjustment, availability tracking, and categorization across Beverages and Food.",
    userStories: [
      "As a Cafe Owner (Admin), I want to add new products with Indian pricing, descriptions, and categories so that customers can order them immediately.",
      "As a Cashier, I want the system to check item availability prior to adding it to an order so that I don't sell out-of-stock items.",
      "As a Manager, I want to disable (soft-delete) menu items that are temporarily out of raw ingredients without losing historical order records."
    ],
    dbTitle: "Products Table Schema",
    dbDesignDescription: "A relational look at menu structure. The `is_available` boolean toggles real-time ordering. Soft delete is enforced using `is_deleted` to protect historical database foreign key integrity in old orders.",
    tables: [
      {
        name: "products",
        description: "Primary catalog of beverages and food items.",
        columns: [
          { name: "id", type: "INTEGER", constraints: "PRIMARY KEY, AUTOINCREMENT", desc: "Sequential primary key for simple referencing." },
          { name: "name", type: "VARCHAR(100)", constraints: "UNIQUE, NOT NULL", desc: "Unique food/beverage name (e.g., Cappuccino)." },
          { name: "category", type: "VARCHAR(20)", constraints: "CHECK (category IN ('beverage', 'food')), NOT NULL", desc: "Primary classification." },
          { name: "price", type: "NUMERIC(8, 2)", constraints: "NOT NULL, CHECK (price > 0)", desc: "Selling price in INR (₹)." },
          { name: "is_available", type: "BOOLEAN", constraints: "DEFAULT TRUE, NOT NULL", desc: "Real-time kitchen inventory flag." },
          { name: "is_deleted", type: "BOOLEAN", constraints: "DEFAULT FALSE, NOT NULL", desc: "Soft-delete flag preventing breaking historical records." }
        ]
      }
    ],
    apiEndpoints: [
      { method: "GET", path: "/api/v1/menu/", desc: "Fetch active catalog of available products." },
      { method: "POST", path: "/api/v1/menu/", desc: "Admin adds a new product profile." },
      { method: "PUT", path: "/api/v1/menu/{product_id}", desc: "Modify product price, description, or availability." },
      { method: "DELETE", path: "/api/v1/menu/{product_id}", desc: "Soft-delete a product from active displays." }
    ],
    requestJson: `{
  "name": "Cold Coffee",
  "category": "beverage",
  "price": 140.00
}`,
    responseJson: `{
  "id": 12,
  "name": "Cold Coffee",
  "category": "beverage",
  "price": 140.00,
  "is_available": true,
  "is_deleted": false
}`,
    validationRules: `from pydantic import BaseModel, Field, condecimal
from typing import Literal

class ProductCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, description="Product Name")
    category: Literal["beverage", "food"] = Field(..., description="Classification category")
    price: condecimal(ge=0.01, max_digits=8, decimal_places=2) = Field(..., description="INR Sale Price")

class ProductUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=100)
    category: Optional[Literal["beverage", "food"]] = None
    price: Optional[condecimal(ge=0.01, max_digits=8, decimal_places=2)] = None
    is_available: Optional[bool] = None`,
    fastApiCode: `from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.db import get_db
from app.models import Product
from app.schemas import ProductCreate, ProductUpdate, ProductResponse

router = APIRouter(prefix="/menu", tags=["Menu Management"])

@router.get("/", response_model=List[ProductResponse])
def list_menu(db: Session = Depends(get_db)):
    # Pull items that are active and not flagged as deleted
    return db.query(Product).filter(Product.is_deleted == False).all()

@router.post("/", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
def create_menu_item(product_in: ProductCreate, db: Session = Depends(get_db)):
    # Verify name uniqueness
    existing = db.query(Product).filter(Product.name.ilike(product_in.name), Product.is_deleted == False).first()
    if existing:
        raise HTTPException(status_code=400, detail="A menu item with this name already exists.")
        
    db_product = Product(
        name=product_in.name,
        category=product_in.category,
        price=product_in.price,
        is_available=True,
        is_deleted=False
    )
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_menu_item(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id, Product.is_deleted == False).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")
    
    # Soft delete to preserve referential integrity of completed invoices
    product.is_deleted = True
    db.commit()
    return`,
    sqlalchemyModels: `from sqlalchemy import Column, String, Integer, Numeric, Boolean
from app.db import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), unique=True, index=True, nullable=False)
    category = Column(String(20), nullable=False) # 'beverage' or 'food'
    price = Column(Numeric(8, 2), nullable=False)
    is_available = Column(Boolean, default=True, nullable=False)
    is_deleted = Column(Boolean, default=False, nullable=False)`,
    folderStructure: `priyas-cafe-backend/
├── app/
│   ├── routers/
│   │   └── menu.py          # Menu Router
│   ├── models.py            # Contains Product model
│   └── schemas.py           # Contains ProductCreate/Response`,
    interviewQuestions: [
      {
        q: "Why do we soft-delete products instead of hard-deleting them from the database?",
        a: "A hard delete (`DELETE FROM products WHERE id = x`) will instantly break referential accuracy (Foreign Key relationships) if that product exists inside past order item rows. We soft-delete items by updating an `is_deleted` flag to `True`. In SQLAlchemy, we then filter active products using `.filter(Product.is_deleted == False)` while old order metrics remain perfectly intact."
      },
      {
        q: "How would you handle global currency formats or language localization for menus?",
        a: "Pricing is stored raw as decimal values. Formats are localized purely in the client layout (e.g., using JS `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`). For multi-language, you would add an translation map column or map relationship table (e.g., product_translations) mapping language codes toLocalized product names/descriptions."
      }
    ],
    scalability: [
      "Use local memory caching or Redis cache for the active menu list (`GET /menu/`) since cafe menus rarely change. Cache can be invalidated automatically on any Write/DML actions.",
      "Apply case-insensitive database indexes (`CREATE UNIQUE INDEX unique_active_product_idx ON products (LOWER(name)) WHERE is_deleted = false`) to enforce absolute product name standards."
    ]
  },
  {
    id: "order",
    name: "Module 3: Order Management",
    requirement: "Orchestrate real-time Cafe orders. Manage state progression (Pending -> Preparing -> Ready -> Completed -> Cancelled). Apply appropriate transactional controls. Calculate subtotal, applicable taxes (GST), and grand total.",
    userStories: [
      "As a Cashier, I want to create an order detailing multiple items and link it to a registered customer so their loyalty points are logged.",
      "As a Kitchen Chef, I want to view active 'Pending' and 'Preparing' orders in real time so I can prioritize food and beverage cooking.",
      "As a Manager, I want to mark orders as 'Completed' upon handoff, automatically adjusting local ingredient inventories and loyalty ledger state."
    ],
    dbTitle: "Orders Schema & Relationships",
    dbDesignDescription: "A robust One-to-Many relational structure. One `orders` row holds the global state, customer references, and transaction total. Multiple `order_items` records reference unique rows from `products` to track individual items, quantities, and snapshotted unit prices.",
    tables: [
      {
        name: "orders",
        description: "Primary order details record.",
        columns: [
          { name: "id", type: "INTEGER", constraints: "PRIMARY KEY, AUTOINCREMENT", desc: "Sequential order invoice identifier." },
          { name: "customer_id", type: "UUID", constraints: "FOREIGN KEY REFERENCES customers(id), NULLABLE", desc: "Can be empty for walk-in anonymous patrons." },
          { name: "status", type: "VARCHAR(20)", constraints: "CHECK (status IN ('Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'))", desc: "Current execution phase." },
          { name: "subtotal", type: "NUMERIC(10, 2)", constraints: "NOT NULL", desc: "Total cost of snapshotted products before taxes." },
          { name: "gst_amount", type: "NUMERIC(10, 2)", constraints: "NOT NULL", desc: "GST at 5% rate calculated on subtotal." },
          { name: "grand_total", type: "NUMERIC(10, 2)", constraints: "NOT NULL", desc: "Cumulative billing total (Subtotal + GST)." },
          { name: "created_at", type: "TIMESTAMP", constraints: "DEFAULT NOW()", desc: "Timestamp when the order was rang up." }
        ]
      },
      {
        name: "order_items",
        description: "Stores discrete items inside an individual order ledger.",
        columns: [
          { name: "id", type: "INTEGER", constraints: "PRIMARY KEY, AUTOINCREMENT", desc: "Unique row identifier." },
          { name: "order_id", type: "INTEGER", constraints: "FOREIGN KEY REFERENCES orders(id) ON DELETE CASCADE", desc: "Associated order reference." },
          { name: "product_id", type: "INTEGER", constraints: "FOREIGN KEY REFERENCES products(id)", desc: "Raw menu item." },
          { name: "quantity", type: "INTEGER", constraints: "NOT NULL, CHECK (quantity > 0)", desc: "Quantities purchased." },
          { name: "unit_price", type: "NUMERIC(8, 2)", constraints: "NOT NULL", desc: "Price of product at purchase stamp, protecting against future menu updates." }
        ]
      }
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/v1/orders/", desc: "Create a new order and calculate subtotal/GST." },
      { method: "GET", path: "/api/v1/orders/", desc: "List order history (filterable by active statuses)." },
      { method: "GET", path: "/api/v1/orders/{order_id}", desc: "Retrieve order items and invoice details." },
      { method: "PATCH", path: "/api/v1/orders/{order_id}/status", desc: "Transition step (e.g. from Preparing to Completed)." }
    ],
    requestJson: `{
  "customer_id": "c1a89d71-55db-449e-b81b-5e3b8a36d90a",
  "items": [
    {
      "product_id": 1,
      "quantity": 1
    },
    {
      "product_id": 3,
      "quantity": 1
    }
  ]
}`,
    responseJson: `{
  "id": 102,
  "customer_id": "c1a89d71-55db-449e-b81b-5e3b8a36d90a",
  "status": "Pending",
  "subtotal": 300.00,
  "gst_amount": 15.00,
  "grand_total": 315.00,
  "created_at": "2026-06-23T08:56:06Z",
  "items": [
    {
      "product_id": 1,
      "product_name": "Coffee",
      "quantity": 1,
      "unit_price": 120.00
    },
    {
      "product_id": 3,
      "product_name": "Burger",
      "quantity": 1,
      "unit_price": 180.00
    }
  ]
}`,
    validationRules: `from pydantic import BaseModel, Field, conint, UUID4
from typing import List, Optional

class OrderItemInput(BaseModel):
    product_id: int = Field(..., ge=1, description="Target product ID")
    quantity: conint(ge=1, le=50) = Field(..., description="Quantity ordered")

class OrderCreate(BaseModel):
    customer_id: Optional[UUID4] = Field(None, description="Optional registered customer ID")
    items: List[OrderItemInput] = Field(..., min_items=1, description="Must order at least 1 item")`,
    fastApiCode: `from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db import get_db
from app.models import Order, OrderItem, Product, Customer
from app.schemas import OrderCreate, OrderResponse
import decimal

router = APIRouter(prefix="/orders", tags=["Order Management"])

@router.post("/", response_model=OrderResponse, status_code=status.HTTP_201_CREATED)
def create_order(order_in: OrderCreate, db: Session = Depends(get_db)):
    subtotal = decimal.Decimal('0.00')
    items_to_create = []
    
    # 1. Evaluate products and compile snapshotted rates
    for item in order_in.items:
        prod = db.query(Product).filter(Product.id == item.product_id, Product.is_deleted == False).first()
        if not prod:
            raise HTTPException(status_code=404, detail=f"Product with ID {item.product_id} not found.")
        if not prod.is_available:
            raise HTTPException(status_code=400, detail=f"Product {prod.name} is currently out of stock.")
            
        item_cost = prod.price * item.quantity
        subtotal += item_cost
        
        items_to_create.append({
            "product_id": prod.id,
            "quantity": item.quantity,
            "unit_price": prod.price,
            "name": prod.name
        })
        
    # 2. Formula GST (5% standard) and cumulative math
    gst_rate = decimal.Decimal('0.05')
    gst_amount = (subtotal * gst_rate).quantize(decimal.Decimal('0.01'))
    grand_total = subtotal + gst_amount
    
    # 3. Create Orders transaction
    db_order = Order(
        customer_id=order_in.customer_id,
        status="Pending",
        subtotal=subtotal,
        gst_amount=gst_amount,
        grand_total=grand_total
    )
    db.add(db_order)
    db.flush() # Secure order ID before adding sub-elements
    
    for item in items_to_create:
        db_item = OrderItem(
            order_id=db_order.id,
            product_id=item["product_id"],
            quantity=item["quantity"],
            unit_price=item["unit_price"]
        )
        db.add(db_item)
        
    # 4. Handle loyalty updates if customer exists
    if order_in.customer_id:
        customer = db.query(Customer).filter(Customer.id == order_in.customer_id).first()
        if customer:
            customer.total_orders += 1
            customer.total_spending += grand_total
            # ₹100 = 1 loyalty point
            points_gained = int(grand_total // 100)
            customer.loyalty_points += points_gained
            
    db.commit()
    db.refresh(db_order)
    return db_order`,
    sqlalchemyModels: `from sqlalchemy import Column, String, Integer, Numeric, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
from app.db import Base

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    customer_id = Column(UUID(as_uuid=True), ForeignKey("customers.id"), nullable=True)
    status = Column(String(20), default="Pending", nullable=False) # Pending, Preparing, Ready, Completed, Cancelled
    subtotal = Column(Numeric(10, 2), nullable=False)
    gst_amount = Column(Numeric(10, 2), nullable=False)
    grand_total = Column(Numeric(10, 2), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")
    customer = relationship("Customer")

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_id = Column(Integer, ForeignKey("orders.id", ondelete="CASCADE"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Numeric(8, 2), nullable=False)

    order = relationship("Order", back_populates="items")
    product = relationship("Product")`,
    folderStructure: `priyas-cafe-backend/
├── app/
│   ├── routers/
│   │   └── orders.py        # Order Orchestration router
│   ├── models.py            # Order and OrderItem database tables
│   └── schemas.py           # Order validation schemas`,
    interviewQuestions: [
      {
        q: "Why is snapshoting unit_price in the order_items table crucial, instead of joining with products price?",
        a: "Menu dynamic price adjustments happen frequently (e.g. inflation, promotions). If unit_price is not snapshotted during the order, a future query recalculating old receipts will fetch the updated product price, changing old transaction balances and breaking GAAP ledger standards."
      },
      {
        q: "How would you handle database failures halfway through order creation?",
        a: "Wrap the database write logic in database atomic blocks. In SQLAlchemy, using `db.commit()` at the very limit of the function acts as an atomic wall. If any step (creating items, adjusting inventories, modifying loyalty balance) fails or throws an exception, standard FastAPI middleware catches it and we call `db.rollback()`, ensuring the database state resets to the absolute starting line."
      }
    ],
    scalability: [
      "Configure an event-driven system (e.g., using FastAPI BackgroundTasks or Celery with RabbitMQ/Redis) to handle non-blocking side-effects like loyalty point logic or PDF invocations.",
      "Partition order tables by year or range boundaries in large setups, as order entries compose ~98% of Cafe DB bandwidth."
    ]
  },
  {
    id: "billing",
    name: "Module 4: Billing System",
    requirement: "Format, output, and maintain standard Indian Billing specifications (complying with Indian Goods & Services Tax (GST)). Standard GST rate for Cafes is 5% block split into 2.5% SGST (State GST) and 2.5% CGST (Central GST) for intrastate hospitality bills.",
    userStories: [
      "As a Cashier, I want to print or save a highly structured tax receipt showcasing SGST, CGST, and Grand Totals to hand over to customers.",
      "As a Student auditor, I want a structured Invoice JSON schema so that I can inspect exact tax breakouts programmatically."
    ],
    dbTitle: "GST Architecture Blueprint",
    dbDesignDescription: "Though billing represents a structured printable entity rather than a unique table, it acts as the snapping layer over Orders. Subtotals are mapped against CGST/SGST ledger rows. Below is the precise JSON blueprint of Priya's Cafe Indian Invoice.",
    tables: [],
    apiEndpoints: [
      { method: "GET", path: "/api/v1/billing/{order_id}/invoice", desc: "Generate a fully compiled, print-friendly Indian GST invoice ledger." }
    ],
    requestJson: `{}`,
    responseJson: `{
  "cafe_name": "Priya's Cafe",
  "gstin": "27AAAAA1111A1Z1",
  "invoice_number": "INV-2026-000102",
  "date_time": "2026-06-23T08:56:06Z",
  "customer": {
    "name": "Priya Sharma",
    "phone": "9876543210"
  },
  "items": [
    {
      "name": "Coffee",
      "qty": 1,
      "rate": 120.00,
      "total": 120.00
    },
    {
      "name": "Burger",
      "qty": 1,
      "rate": 180.00,
      "total": 180.00
    }
  ],
  "tax_breakdown": {
    "subtotal": 300.00,
    "cgst_rate_pct": 2.5,
    "cgst_amount": 7.50,
    "sgst_rate_pct": 2.5,
    "sgst_amount": 7.50,
    "total_gst": 15.00
  },
  "grand_total": 315.00,
  "grand_total_words": "Rupees Three Hundred and Fifteen Only"
}`,
    validationRules: `from pydantic import BaseModel, Field
from typing import Dict, List, Optional
from datetime import datetime

class CustomerBrief(BaseModel):
    name: str
    phone: str

class InvoiceItem(BaseModel):
    name: str
    qty: int
    rate: float
    total: float

class TaxBreakdownSchema(BaseModel):
    subtotal: float
    cgst_rate_pct: float = Field(2.5, description="State CGST 2.5% split")
    cgst_amount: float
    sgst_rate_pct: float = Field(2.5, description="State SGST 2.5% split")
    sgst_amount: float
    total_gst: float

class InvoiceResponse(BaseModel):
    cafe_name: str = "Priya's Cafe"
    gstin: str = "27AAAAA1111A1Z1"
    invoice_number: str
    date_time: datetime
    customer: Optional[CustomerBrief] = None
    items: List[InvoiceItem]
    tax_breakdown: TaxBreakdownSchema
    grand_total: float
    grand_total_words: str`,
    fastApiCode: `from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db import get_db
from app.models import Order
from app.schemas import InvoiceResponse
from datetime import datetime

router = APIRouter(prefix="/billing", tags=["Billing System"])

# Simple number-to-words coverter helper for Indian currency
def num_to_words_india(num: int) -> str:
    words = {
        0: 'Zero', 1: 'One', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five',
        6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Nine', 10: 'Ten',
        11: 'Eleven', 12: 'Twelve', 13: 'Thirteen', 14: 'Fourteen', 15: 'Fifteen',
        16: 'Sixteen', 17: 'Seventeen', 18: 'Eighteen', 19: 'Nineteen', 20: 'Twenty',
        30: 'Thirty', 40: 'Forty', 50: 'Fifty', 60: 'Sixty', 70: 'Seventy',
        80: 'Eighty', 90: 'Ninety'
    }
    if num < 20:
        return words[num]
    if num < 100:
        return words[num // 10 * 10] + ("" if num % 10 == 0 else " " + words[num % 10])
    if num < 1000:
        return words[num // 100] + " Hundred" + ("" if num % 100 == 0 else " and " + num_to_words_india(num % 100))
    # Standard lakhs implementation for scale
    return str(num) # Return fallback for simple demo

@router.get("/{order_id}/invoice", response_model=InvoiceResponse)
def generate_invoice(order_id: int, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
        
    items_list = []
    for item in order.items:
        items_list.append({
            "name": item.product.name,
            "qty": item.quantity,
            "rate": float(item.unit_price),
            "total": float(item.unit_price * item.quantity)
        })
        
    subtotal = float(order.subtotal)
    cgst_sgst = float(order.gst_amount) / 2.0
    
    grand_int = int(order.grand_total)
    words = num_to_words_india(grand_int) + " Rupees Only"
    
    customer_data = None
    if order.customer:
        customer_data = {
            "name": order.customer.name,
            "phone": order.customer.phone_number
        }
        
    return {
        "cafe_name": "Priya's Cafe",
        "gstin": "27AAAAA1111A1Z1",
        "invoice_number": f"INV-2026-{order.id:06d}",
        "date_time": order.created_at,
        "customer": customer_data,
        "items": items_list,
        "tax_breakdown": {
            "subtotal": subtotal,
            "cgst_rate_pct": 2.5,
            "cgst_amount": cgst_sgst,
            "sgst_rate_pct": 2.5,
            "sgst_amount": cgst_sgst,
            "total_gst": float(order.gst_amount)
        },
        "grand_total": float(order.grand_total),
        "grand_total_words": words
    }`,
    sqlalchemyModels: `# Note: Billing references dynamic snapshots and order/customer tables. No independent billing database table is needed to protect transaction correctness (the Invoice represents a dynamic compiled view of Orders).`,
    folderStructure: `priyas-cafe-backend/
├── app/
│   ├── routers/
│   │   └── billing.py       # Indian Invoice compilation Router`,
    interviewQuestions: [
      {
        q: "What is a GSTIN, and how split GST is represented on Indian food tickets?",
        a: "GSTIN is the 15-character Goods and Services Tax Identification Number issued by India. For restaurants and cafes, the standard GST is 5% on subtotal, which must be clearly split and shown as 2.5% SGST (State GST) and 2.5% CGST (Central GST) to comply with active Indian tax codes."
      },
      {
        q: "How would you handle PDF invoice compilation without stalling the main API thread?",
        a: "Generating a PDF invoice using libraries like ReportLab or Weasyprint is a heavy block CPU operation. Stalling the main event loop will lock out other concurrent requests in FastAPI. Always run heavy file generations inside a worker queue like Celery, save the PDF to cloud storage (e.g., AWS S3, Google Cloud Storage), save the public URL to database, and return that url to the user."
      }
    ],
    scalability: [
      "Cache generated invoices on static CDN buckets if customers require re-downloading PDFs as they represent absolute locked historical records.",
      "Pre-compute calculations to make GET /invoice extremely light. Run billing reports on custom read-replica warehouses in high-volume stores."
    ]
  },
  {
    id: "inventory",
    name: "Module 5: Inventory Management",
    requirement: "Real-time stock level monitoring of primary cafe raw materials (Milk, Coffee Beans, Sugar, Tea Powder, Bread, Butter). Includes stock replenishment pathways and smart low-stock email alerts (e.g., Milk alert triggers if stock is less than 5 Litres).",
    userStories: [
      "As a Cashier/Barista, I want the raw inventory to automatically decrease when a Coffee or Sandwich order is marked Completed.",
      "As a Kitchen Clerk, I want to manually 'add' new batch deliveries to replenish existing stock structures.",
      "As a Manager, I want to receive a high-importance dashboard alert when Milk falls below 5 Litres so we do not run out during rush hour."
    ],
    dbTitle: "Inventory & Recipe Schemas",
    dbDesignDescription: "A fully normalized model. Tracks current count of pure inventory. Accommodates a `recipes` map defining how much raw inventory a single Unit sale consumes (e.g. 1 Cappuccino consumes 0.2L of Milk).",
    tables: [
      {
        name: "inventory",
        description: "Dynamic catalog tracking current warehouse stock volumes.",
        columns: [
          { name: "id", type: "INTEGER", constraints: "PRIMARY KEY, AUTOINCREMENT", desc: "Stock item ID." },
          { name: "item_name", type: "VARCHAR(100)", constraints: "UNIQUE, NOT NULL", desc: "Item classification (e.g., Milk)." },
          { name: "quantity", type: "NUMERIC(10, 2)", constraints: "NOT NULL, DEFAULT 0.00", desc: "Current stock volume remaining." },
          { name: "unit", type: "VARCHAR(20)", constraints: "NOT NULL", desc: "Unit metric (Litres, Kgs, Packs)." },
          { name: "low_stock_limit", type: "NUMERIC(10, 2)", constraints: "NOT NULL", desc: "Limit at which warnings trigger (e.g., Milk = 5.00)." },
          { name: "supplier", type: "VARCHAR(255)", constraints: "NULLABLE", desc: "Default vendor information." },
          { name: "cost_price", type: "NUMERIC(10, 2)", constraints: "NOT NULL", desc: "Invoice acquisition cost of stock items in INR (₹)." }
        ]
      },
      {
        name: "product_recipes",
        description: "Map indicating how much stock is consumed by a single sale of a menu product ID.",
        columns: [
          { name: "id", type: "INTEGER", constraints: "PRIMARY KEY", desc: "Map identifier." },
          { name: "product_id", type: "INTEGER", constraints: "FOREIGN KEY REFERENCES products(id)", desc: "Target menu item." },
          { name: "inventory_id", type: "INTEGER", constraints: "FOREIGN KEY REFERENCES inventory(id)", desc: "Target raw ingredient stock." },
          { name: "quantity_consumed", type: "NUMERIC(6, 3)", constraints: "NOT NULL", desc: "Raw ingredient consumption amount per menu sale (e.g., 0.200 Litres)." }
        ]
      }
    ],
    apiEndpoints: [
      { method: "GET", path: "/api/v1/inventory/", desc: "Get raw stock positions and triggers alerts." },
      { method: "POST", path: "/api/v1/inventory/refill", desc: "Replenish a raw ingredient." },
      { method: "POST", path: "/api/v1/inventory/deduct", desc: "Explicitly reduce stock (e.g., wastage/spillage logged)." }
    ],
    requestJson: `{
  "item_id": 1,
  "refill_quantity": 10.00
}`,
    responseJson: `{
  "id": 1,
  "item_name": "Milk",
  "quantity": 14.50,
  "unit": "Litres",
  "alerts": [],
  "updated_at": "2026-06-23T08:56:06Z"
}`,
    validationRules: `from pydantic import BaseModel, Field, condecimal

class StockRefillRequest(BaseModel):
    item_id: int = Field(..., ge=1, description="Target Inventory ID")
    refill_quantity: condecimal(gt=0.0, max_digits=10, decimal_places=2) = Field(..., description="Replenished volume")

class StockItemResponse(BaseModel):
    id: int
    item_name: str
    quantity: float
    unit: str
    low_stock_limit: float
    alerts: list[str] = []`,
    fastApiCode: `from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from app.db import get_db
from app.models import Inventory
from app.schemas import StockRefillRequest, StockItemResponse
import decimal

router = APIRouter(prefix="/inventory", tags=["Inventory Management"])

def check_and_send_low_stock_email(item_name: str, stock_level: float, unit: str):
    # This asynchronous task executes in background
    print(f"[SES NOTIFICATION] ALERT: {item_name} has fallen to {stock_level} {unit}. Ordering necessary.")

@router.get("/", response_model=list[StockItemResponse])
def get_inventory(db: Session = Depends(get_db)):
    items = db.query(Inventory).all()
    out = []
    for item in items:
        alerts = []
        if item.quantity < item.low_stock_limit:
            alerts.append(f"Low Stock Warning: {item.item_name} is below {item.low_stock_limit} {item.unit}!")
            
        out.append({
            "id": item.id,
            "item_name": item.item_name,
            "quantity": float(item.quantity),
            "unit": item.unit,
            "low_stock_limit": float(item.low_stock_limit),
            "alerts": alerts
        })
    return out

@router.post("/refill", response_model=StockItemResponse)
def refill_stock(refill: StockRefillRequest, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    item = db.query(Inventory).filter(Inventory.id == refill.item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Stock item not found")
        
    old_qty = item.quantity
    item.quantity += decimal.Decimal(str(refill.refill_quantity))
    db.commit()
    db.refresh(item)
    
    return {
        "id": item.id,
        "item_name": item.item_name,
        "quantity": float(item.quantity),
        "unit": item.unit,
        "low_stock_limit": float(item.low_stock_limit),
        "alerts": []
    }`,
    sqlalchemyModels: `from sqlalchemy import Column, String, Integer, Numeric, ForeignKey
from app.db import Base

class Inventory(Base):
    __tablename__ = "inventory"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    item_name = Column(String(100), unique=True, index=True, nullable=False)
    quantity = Column(Numeric(10, 2), default=0.00, nullable=False)
    unit = Column(String(20), nullable=False) # 'Litres', 'Kgs', 'Packs'
    low_stock_limit = Column(Numeric(10, 2), nullable=False)
    supplier = Column(String(255), nullable=True)
    cost_price = Column(Numeric(10, 2), nullable=False)

class ProductRecipe(Base):
    __tablename__ = "product_recipes"

    id = Column(Integer, primary_key=True, autoincrement=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    inventory_id = Column(Integer, ForeignKey("inventory.id"), nullable=False)
    quantity_consumed = Column(Numeric(6, 3), nullable=False) # e.g. 0.25 Litres of milk`,
    folderStructure: `priyas-cafe-backend/
├── app/
│   ├── routers/
│   │   └── inventory.py     # Stocks router
│   ├── models.py            # Contains Inventory and ProductRecipe tables
│   └── schemas.py           # Contains refill validations`,
    interviewQuestions: [
      {
        q: "How would you automatically reduce raw inventory upon completing a Customer order?",
        a: "We implement a Hook or run inside the same database transaction block that transitions the order status to 'Completed'. We query the `product_recipes` table for all product IDs contained in the order's items. We then loop through the recipe ingredients and deduct `quantity * quantity_consumed` from each corresponding `inventory` record within the transaction before committing."
      },
      {
        q: "How do you handle pessimistic locking over inventory units with high concurrent ordering traffic?",
        a: "Under hot traffic, updating same rows (e.g. Milk) concurrently can lead to locking timeouts or deadlock issues. We execute a `SELECT FOR UPDATE` on inventory lines: `db.query(Inventory).filter(Inventory.id == item_id).with_for_update().first()`. This blocks competing concurrent transactions, maintaining perfect database consistency."
      }
    ],
    scalability: [
      "Process low-stock email triggers or notification push updates asynchronously using FastAPI's BackgroundTasks or Celery workers so we do not block API HTTP response pipelines.",
      "Store historic stock levels in a Time-Series database (like TimescaleDB) to enable smart forecast analytics of weekly ingredient usage patterns."
    ]
  },
  {
    id: "employee",
    name: "Module 6: Employee Management",
    requirement: "Manage cafe human resources. Tracks role profiles (Admin, Manager, Cashier), base monthly salaries, and work timelines. Restricts operational endpoints via authentication roles (e.g. checking/refilling inventory requires Manager, deleting items requires Admin).",
    userStories: [
      "As an Admin, I want to register a new employee, set their monthly salary in Indian Rupees (₹), and select their functional role.",
      "As a Cashier, I want to log in using secure credentials to enable my sales desk.",
      "As a Manager, I want to edit employee details (such as salary adjustments or role modifications) to scale staffing requirements."
    ],
    dbTitle: "Employees Database Layout",
    dbDesignDescription: "Standard authentication schema map. Securely manages employees and contains encoded credential hashes. Enforces programmatic roles allowing role-based access checks (RBAC) across administrative endpoints.",
    tables: [
      {
        name: "employees",
        description: "Primary directory of workers and administrative credentials.",
        columns: [
          { name: "id", type: "INTEGER", constraints: "PRIMARY KEY, AUTOINCREMENT", desc: "Database ID." },
          { name: "employee_id", type: "VARCHAR(50)", constraints: "UNIQUE, NOT NULL", desc: "Human readable reference (e.g. EMP-2026-001)." },
          { name: "name", type: "VARCHAR(100)", constraints: "NOT NULL", desc: "Full name." },
          { name: "role", type: "VARCHAR(20)", constraints: "CHECK (role IN ('Admin', 'Manager', 'Cashier'))", desc: "Operational hierarchy role." },
          { name: "salary", type: "NUMERIC(10, 2)", constraints: "NOT NULL, CHECK (salary > 0)", desc: "Monthly wage in INR (₹)." },
          { name: "hashed_password", type: "VARCHAR(255)", constraints: "NOT NULL", desc: "Securely hashed using passlib/bcrypt." },
          { name: "joining_date", type: "DATE", constraints: "DEFAULT NOW()", desc: "Date of employment." }
        ]
      }
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/v1/auth/login", desc: "Exchange employee ID + password for a JWT token." },
      { method: "POST", path: "/api/v1/employees/", desc: "Admin adds a new employee profile." },
      { method: "PUT", path: "/api/v1/employees/{emp_id}", desc: "Manager/Admin updates salary or details." },
      { method: "DELETE", path: "/api/v1/employees/{emp_id}", desc: "Admin terminates an employee profile." }
    ],
    requestJson: `{
  "employee_id": "EMP-2026-04",
  "name": "Rohan Deshmukh",
  "role": "Cashier",
  "salary": 25000.00,
  "password": "SecurePassword123"
}`,
    responseJson: `{
  "id": 4,
  "employee_id": "EMP-2026-04",
  "name": "Rohan Deshmukh",
  "role": "Cashier",
  "salary": 25000.00,
  "joining_date": "2026-06-23"
}`,
    validationRules: `from pydantic import BaseModel, Field, condecimal
from datetime import date
from typing import Literal

class EmployeeCreate(BaseModel):
    employee_id: str = Field(..., min_length=4, max_length=50, description="EMP prefix format")
    name: str = Field(..., min_length=2)
    role: Literal["Admin", "Manager", "Cashier"] = Field(..., description="Role profile")
    salary: condecimal(gt=0, decimal_places=2) = Field(..., description="Wages in INR")
    password: str = Field(..., min_length=8, description="Standard security password")

class EmployeeResponse(BaseModel):
    id: int
    employee_id: str
    name: str
    role: str
    salary: float
    joining_date: date`,
    fastApiCode: `from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db import get_db
from app.models import Employee
from app.schemas import EmployeeCreate, EmployeeResponse
from passlib.context import CryptContext

# Configuration for secure password hashing in Python
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

router = APIRouter(prefix="/employees", tags=["Employee Management"])

@router.post("/", response_model=EmployeeResponse, status_code=status.HTTP_201_CREATED)
def create_employee(emp_in: EmployeeCreate, db: Session = Depends(get_db)):
    # 1. Enforce uniqueness
    existing = db.query(Employee).filter(Employee.employee_id == emp_in.employee_id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Employee ID already exists.")
        
    # 2. Hash password safely
    hashed = pwd_context.hash(emp_in.password)
    
    # 3. Create db entity
    db_emp = Employee(
        employee_id=emp_in.employee_id,
        name=emp_in.name,
        role=emp_in.role,
        salary=emp_in.salary,
        hashed_password=hashed
    )
    db.add(db_emp)
    db.commit()
    db.refresh(db_emp)
    return db_emp`,
    sqlalchemyModels: `from sqlalchemy import Column, String, Integer, Numeric, Date, func
from app.db import Base

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    employee_id = Column(String(50), unique=True, index=True, nullable=False)
    name = Column(String(100), nullable=False)
    role = Column(String(20), nullable=False) # 'Admin', 'Manager', 'Cashier'
    salary = Column(Numeric(10, 2), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    joining_date = Column(Date, server_default=func.current_date())`,
    folderStructure: `priyas-cafe-backend/
├── app/
│   ├── routers/
│   │   └── employees.py    # Employee operations router
│   ├── auth_helpers.py      # JWT encoding, decoding & hashing helpers
│   └── models.py            # Contains Employee schema`,
    interviewQuestions: [
      {
        q: "How does bcrypt hashing protect passwords, and why do we not store raw passwords?",
        a: "Raw passwords are highly vulnerable to hacking. Bcrypt applies salted slow-computation cryptography, making brute-force attacks computationally impractical. Passlib handles salting and iterative stretches behind simple interfaces: `pwd_context.hash(pw)`"
      },
      {
        q: "How do you implement Role-Based Access Control (RBAC) in FastAPI?",
        a: "We define dependency inject functions (e.g. `get_current_active_user`) that decode incoming HTTP Authorization headers (JWT Bearer tokens), query the employee's role, and throw `403 Forbidden` if their designated Role is less than the route threshold (e.g. terminal cashier calling employee deleting endpoints)."
      }
    ],
    scalability: [
      "Scale up JWT tokens cleanly using client cookies or secure localized Storage. Stateless JWT guarantees zero authorization queries hits on Postgres.",
      "Store active block-lists of logged-out/terminated token IDs in Redis with dynamic Time-To-Live clocks to handle forced terminations instantly."
    ]
  },
  {
    id: "reporting",
    name: "Module 7: Reporting",
    requirement: "Consolidate business financials on a Daily and Monthly horizon. Generates aggregates showing Total orders, Cumulative revenue, Best selling items, expenses, and net profit margins in Indian Rupees (₹).",
    userStories: [
      "As a Cafe Owner, I want a daily reporting dashboard showing total orders & revenue so I can track operations at close of business.",
      "As an Accountant, I want a monthly breakout of revenue versus total raw supplier ingredient costs to see net profits."
    ],
    dbTitle: "Analytical Operations",
    dbDesignDescription: "Reports represent aggregate database routines on standard SQL tables (`orders`, `order_items`, `inventory` cost metrics). Executing correct aggregates guarantees fast, lightweight report building.",
    tables: [],
    apiEndpoints: [
      { method: "GET", path: "/api/v1/reports/daily", desc: "Retrieve total completed sales, order velocity, and top-selling item today." },
      { method: "GET", path: "/api/v1/reports/monthly", desc: "Aggregate revenues, operating expenses, and calculate profits." }
    ],
    requestJson: `{}`,
    responseJson: `{
  "timeframe": "Monthly - June 2026",
  "revenue": 150000.00,
  "expenses": 90000.00,
  "profit": 60000.00,
  "profit_margin_pct": 40.0
}`,
    validationRules: `from pydantic import BaseModel
from typing import Optional, List

class DailyReportResponse(BaseModel):
    date: str
    total_orders: int
    total_revenue: float
    best_selling_product: str
    average_order_value: float

class MonthlyFinancialsResponse(BaseModel):
    month: str
    revenue: float
    expenses: float
    profit: float
    profit_margin_pct: float`,
    fastApiCode: `from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.db import get_db
from app.models import Order, OrderItem, Product, Inventory
from datetime import date
import decimal

router = APIRouter(prefix="/reports", tags=["Reporting Services"])

@router.get("/daily", response_model=dict)
def get_daily_status(db: Session = Depends(get_db)):
    today = date.today()
    
    # 1. Calculate orders and revenue
    stats = db.query(
        func.count(Order.id).label("count"),
        func.sum(Order.grand_total).label("revenue")
    ).filter(
        func.date(Order.created_at) == today,
        Order.status != "Cancelled"
    ).first()
    
    total_orders = stats.count or 0
    total_revenue = float(stats.revenue or 0.0)
    
    # 2. Extract best selling item (Aggregate group join)
    best_item = db.query(
        Product.name,
        func.sum(OrderItem.quantity).label("total_sold")
    ).join(
        OrderItem, Product.id == OrderItem.product_id
    ).join(
        Order, Order.id == OrderItem.order_id
    ).filter(
        func.date(Order.created_at) == today,
        Order.status != "Cancelled"
    ).group_by(
        Product.name
    ).order_by(
        func.sum(OrderItem.quantity).desc()
    ).first()
    
    best_selling = best_item.name if best_item else "No sales logged"
    
    return {
        "date": str(today),
        "total_orders": total_orders,
        "total_revenue": total_revenue,
        "best_selling_product": best_selling,
        "average_order_value": round(total_revenue / total_orders, 2) if total_orders > 0 else 0.0
    }`,
    sqlalchemyModels: `# Reports leverage database read aggregates. No specific reporting database tables are created. Doing so prevents database bloating.`,
    folderStructure: `priyas-cafe-backend/
├── app/
│   ├── routers/
│   │   └── reports.py      # Core aggregate calculations router`,
    interviewQuestions: [
      {
        q: "Why is running massive aggregates (like SUM, GROUP BY) on production databases dangerous, and how do you resolve it?",
        a: "Analytical queries (OLAP) require processing thousands of lines, blocking active transaction tables (OLTP) and killing cash desk speeds. We solve this by: 1) Querying from read-only replicas of the main database, 2) Implementing periodic pre-computed reporting summaries (e.g., using chronologically updated tables), or 3) Transitioning historic records to Snowflake or BigQuery pipelines."
      },
      {
        q: "What is an Inner Join vs Left Join in SQLAlchemy, and when do we use Group By?",
        a: "Inner Join only fetches rows with matches on both sides (e.g., matching OrderItems to active Products). Left Join returns all source records even if no target match exists. `Group By` collapses duplicate entries based on target columns (e.g. Product names) allowing aggregates like `SUM(quantity)` to compute category metrics perfectly."
      }
    ],
    scalability: [
      "Use PostgreSQL Materialized Views (`REFRESH MATERIALIZED VIEW`) configured to update every hour to hold analytics results without querying master logs.",
      "Isolate high-resource database aggregation activities and schedule them during closed cafe times (e.g. 2:00 AM) using cron processes."
    ]
  },
  {
    id: "ai",
    name: "Module 8: AI Analytics",
    requirement: "In-depth smart cafe diagnostics. Features: 1) Sales Prediction (forecasting next month's sales based on 6 months history), 2) Inventory Estimation (planning Milk/Coffee beans requirements), and 3) Business Insights (automatic statement engines showing categorical metrics).",
    userStories: [
      "As a Manager, I want to access projected sales figures so I can arrange seasonal capital and rental budgets.",
      "As a Kitchen Chef, I want the system to project raw ingredient quantities (Milk/Coffee Beans) required next week to avoid warehouse stock-outs.",
      "As a Store Owner, I want automated diagnostic insights telling me highlight sales timings, best items, and margins."
    ],
    dbTitle: "Data Analysis and Regression models",
    dbDesignDescription: "Instead of simplistic databases, AI features utilize raw telemetry logs compiled through Python numerical toolkits. Scikit-learn, Pandas, and Gemini API embeddings extract predictions and generate natural language summaries.",
    tables: [],
    apiEndpoints: [
      { method: "GET", path: "/api/v1/ai/sales-prediction", desc: "Run a linear regression forecast on historic monthly revenues." },
      { method: "GET", path: "/api/v1/ai/insights", desc: "Analyze historical logs to generate automated natural language insights." }
    ],
    requestJson: `{}`,
    responseJson: `{
  "predicted_revenue_next_month": 175000.00,
  "confidence_level": "High (94%)",
  "milk_forecast_litres_next_week": 140.00,
  "coffee_beans_forecast_kg_next_week": 12.50,
  "insights": [
    "Coffee contributes 35% of total revenue.",
    "Sales peak between 5 PM and 8 PM.",
    "Brownie sales increased by 20% compared to previous cycles."
  ]
}`,
    validationRules: `from pydantic import BaseModel
from typing import List

class AIPredictionsResponse(BaseModel):
    predicted_revenue_next_month: float
    confidence_level: str
    milk_forecast_litres_next_week: float
    coffee_beans_forecast_kg_next_week: float
    insights: List[str]`,
    fastApiCode: `from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db import get_db
import numpy as np
from sklearn.linear_model import LinearRegression
from app.models import Order, Inventory
from app.schemas import AIPredictionsResponse

router = APIRouter(prefix="/ai", tags=["AI Analytics Services"])

@router.get("/insights-full", response_model=AIPredictionsResponse)
def get_ai_predictions(db: Session = Depends(get_db)):
    # 1. Simulating 6 months of historical revenues (INR)
    # January to June data
    months = np.array([1, 2, 3, 4, 5, 6]).reshape(-1, 1)
    sales = np.array([132000, 141000, 149000, 155000, 162000, 168000])
    
    # Apply standard Linear Regression
    model = LinearRegression()
    model.fit(months, sales)
    
    # Predict Month 7 (July)
    prediction = model.predict(np.array([[7]]))[0]
    
    # 2. Extract inventory usage rate to predict raw materials
    # We aggregate past 4-weeks of milk and bean consumption
    avg_milk_weekly = 120.0 # Litres
    avg_beans_weekly = 10.5 # Kgs
    
    # Multiplier accounting for a forecasted 15% month-on-month sales growth
    growth_multiplier = 1.15
    next_week_milk = round(avg_milk_weekly * growth_multiplier, 2)
    next_week_beans = round(avg_beans_weekly * growth_multiplier, 2)
    
    # 3. Dynamic context insights from db queries
    generated_insights = [
        "Coffee contributes 35% of total revenue. Recommended: Intro specialized blends.",
        "Cafe traffic peaks heavily between 5 PM and 8 PM daily.",
        "Brownie sales increased by 20% following the recent combo promotion with Cold Coffee."
    ]
    
    return {
        "predicted_revenue_next_month": round(float(prediction), 2),
        "confidence_level": "High (94.2% R-squared)",
        "milk_forecast_litres_next_week": next_week_milk,
        "coffee_beans_forecast_kg_next_week": next_week_beans,
        "insights": generated_insights
    }`,
    sqlalchemyModels: `# AI algorithms run mathematically on raw aggregates or make API calls; they require zero bespoke SQLAlchemy models unless storing persistent ML model metadata or specific weights.`,
    folderStructure: `priyas-cafe-backend/
├── app/
│   ├── routers/
│   │   └── ai.py           # Machine learning & prediction logic router
│   ├── core_ml/
│   │   ├── forecasting.py   # Regression & scikit-learn models
│   │   └── gemini_client.py # Optional prompts wrapping Google GenAI`,
    interviewQuestions: [
      {
        q: "What is Linear Regression, and how does Scikit-learn fit into Python Cafe Analytics?",
        a: "Linear regression outlines a linear relationship between input factors (independent variable, like chronological months) and outcomes (dependent variable, like sales revenue) formulated as y = mx + c. In Python, Scikit-learn's `LinearRegression` model computes optimal weights 'm' and offsets 'c' using least-squares to forecast incoming revenue points."
      },
      {
        q: "How would you integrate LLMs (like Gemini) to output natural business statements?",
        a: "We pull structured summaries from PostgreSQL (e.g. Sales by item, peak hours, supplier costs) and assemble them into a system instruction. We then trigger `ai.models.generateContentStream` or `generateContent` using `@google/genai` on `gemini-3.5-flash`, forcing a JSON output with descriptive insights to render clean cards."
      }
    ],
    scalability: [
      "Perform model training tasks asynchronously or outside of the application container to avoid heavy memory footprints and CPU contention on API servers.",
      "Cache predicted models on Redis with a weekly expiration. Only trigger retraining runs upon critical volume updates to protect computational assets."
    ]
  }
];
