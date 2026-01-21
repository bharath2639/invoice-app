"use client";
import { FileText, Eye } from "lucide-react";
import { InvoiceData } from "../app/types";

interface SavedListProps {
  invoices: InvoiceData[];
  onView: (invoice: InvoiceData, type: "TAX" | "INTERNAL") => void;
  onNew: () => void;
}

export default function SavedList({ invoices, onView, onNew }: SavedListProps) {
  return (
    <div className="p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Saved Invoices</h2>
            <button onClick={onNew} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
                + Create New Bill
            </button>
        </div>

        <div className="grid gap-4">
            {invoices.length === 0 && (
                <div className="text-center py-10 bg-white rounded-lg border border-dashed border-gray-300">
                    <p className="text-gray-500">No invoices saved yet.</p>
                </div>
            )}

            {invoices.map((inv) => (
                <div key={inv.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 hover:shadow-md transition">
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                            <FileText size={24}/>
                        </div>
                        <div>
                            <div className="font-bold text-lg text-gray-800">{inv.customerName}</div>
                            <div className="text-sm text-gray-500">{inv.date} • ID: {inv.id.slice(0,6)}</div>
                        </div>
                    </div>
                    
                    <div className="flex gap-3">
                        <button 
                            onClick={() => onView(inv, "TAX")} 
                            className="flex items-center px-4 py-2 border border-blue-600 text-blue-600 font-medium rounded hover:bg-blue-50 transition"
                        >
                            <Eye size={16} className="mr-2"/> Tax Invoice
                        </button>
                        <button 
                            onClick={() => onView(inv, "INTERNAL")} 
                            className="flex items-center px-4 py-2 border border-orange-600 text-orange-600 font-medium rounded hover:bg-orange-50 transition"
                        >
                             <Eye size={16} className="mr-2"/> Internal Bill
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
}