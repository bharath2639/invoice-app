"use client";
import { useState } from "react";
import { Save } from "lucide-react";
import { Item , Extras, InvoiceData } from "./app/types";
import MainBillInput from "./components/MainBillInput";
import InvoicePreview from "./components/InvoicePreview";
import SavedList from "./components/SavedList";

// --- HELPER: SAFE ID GENERATOR ---
// This prevents the "crypto.randomUUID" crash on HTTP/LAN connections
const generateId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    try {
      return crypto.randomUUID();
    } catch (e) {
      // Fallback
    }
  }
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export default function Home() {
  // --- APP STATE ---
  const [viewMode, setViewMode] = useState<"EDIT" | "LIST" | "VIEW_TAX" | "VIEW_INTERNAL">("EDIT");
  
  // Input State
  const [customerName, setCustomerName] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [partA, setPartA] = useState<Item[]>([{ id: '1', name: '', quantity: 0, rate: 0 }]);
  const [partB, setPartB] = useState<Item[]>([{ id: '1', name: '', quantity: 0, rate: 0 }]);
  const [extras, setExtras] = useState<Extras>({ transport: 0, labor: 0, standAdvance: 0 });
  
  // Data Store
  const [savedInvoices, setSavedInvoices] = useState<InvoiceData[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceData | null>(null);

  // --- CALCULATIONS ---
  const calculateTotal = (items: Item[]) => items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  
  const totalA_Items = calculateTotal(partA);
  const subtotalA = totalA_Items + extras.transport + extras.labor + extras.standAdvance;
  const gstAmount = subtotalA * 0.18;
  const grandTotalA = subtotalA + gstAmount;
  const grandTotalB = calculateTotal(partB);
  const finalTotal = grandTotalA + grandTotalB;

  // --- ACTIONS ---
  const handleSave = () => {
    if (!customerName) return alert("Please enter customer name");
    
    // USES SAFE GENERATOR NOW
    const newInvoice: InvoiceData = {
      id: generateId(), 
      customerName,
      date,
      partA,
      partB,
      extras
    };

    setSavedInvoices([newInvoice, ...savedInvoices]);
    alert("Invoice Saved!");
    setViewMode("LIST");
    
    // Reset Form
    setCustomerName("");
    setPartA([{ id: generateId(), name: '', quantity: 0, rate: 0 }]);
    setPartB([{ id: generateId(), name: '', quantity: 0, rate: 0 }]);
    setExtras({ transport: 0, labor: 0, standAdvance: 0 });
  };

  const handleViewInvoice = (invoice: InvoiceData, type: "TAX" | "INTERNAL") => {
    setSelectedInvoice(invoice);
    setViewMode(type === "TAX" ? "VIEW_TAX" : "VIEW_INTERNAL");
  };

  // --- RENDER ---
  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* 1. EDIT MODE */}
      {viewMode === "EDIT" && (
        <div className="max-w-5xl mx-auto pb-24">
            <div className="bg-slate-900 text-white p-6 mb-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">New Bill</h1>
                    <button onClick={() => setViewMode("LIST")} className="text-sm bg-slate-700 px-3 py-1 rounded">View Saved</button>
                </div>
            </div>
            
            <MainBillInput 
                customerName={customerName} setCustomerName={setCustomerName}
                date={date} setDate={setDate}
                partA={partA} setPartA={setPartA}
                partB={partB} setPartB={setPartB}
                extras={extras} setExtras={setExtras}
                grandTotalA={grandTotalA} grandTotalB={grandTotalB}
                subtotalA={subtotalA} gstAmount={gstAmount}
            />

            {/* Sticky Footer for Save */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-lg z-50">
                <div className="max-w-5xl mx-auto flex justify-between items-center">
                    <div>
                        <div className="text-sm text-gray-500">Total A: ₹{grandTotalA.toFixed(2)} + Total B: ₹{grandTotalB.toFixed(2)}</div>
                        <div className="text-2xl font-bold text-gray-900">Final: ₹{finalTotal.toFixed(2)}</div>
                    </div>
                    <button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold flex items-center shadow-md transition">
                        <Save className="mr-2" size={20}/> Save Bill
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* 2. LIST MODE */}
      {viewMode === "LIST" && (
        <SavedList 
            invoices={savedInvoices} 
            onView={handleViewInvoice} 
            onNew={() => setViewMode("EDIT")} 
        />
      )}

      {/* 3. PREVIEW MODE (TAX or INTERNAL) */}
      {(viewMode === "VIEW_TAX" || viewMode === "VIEW_INTERNAL") && selectedInvoice && (
        <InvoicePreview 
            invoice={selectedInvoice} 
            type={viewMode === "VIEW_TAX" ? "TAX" : "INTERNAL"}
            onBack={() => setViewMode("LIST")}
        />
      )}

    </main>
  );
}