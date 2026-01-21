"use client";
import { Share2, ArrowLeft } from "lucide-react";
import { InvoiceData } from "../app/types";

interface InvoicePreviewProps {
  invoice: InvoiceData;
  type: "TAX" | "INTERNAL";
  onBack: () => void;
}

export default function InvoicePreview({ invoice, type, onBack }: InvoicePreviewProps) {
  
  // Calculate totals again for display (or you could store them in the invoice object)
  const calculateTotal = (items: any[]) => items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  
  // LOGIC: Filter data based on Invoice Type
  const itemsToShow = type === "TAX" ? invoice.partA : invoice.partB;
  const showExtras = type === "TAX";
  
  // Totals
  const itemsTotal = calculateTotal(itemsToShow);
  const extrasTotal = showExtras 
    ? (invoice.extras.transport + invoice.extras.labor + invoice.extras.standAdvance) 
    : 0;
  const subTotal = itemsTotal + extrasTotal;
  const gst = type === "TAX" ? subTotal * 0.18 : 0;
  const grandTotal = subTotal + gst;

  // WhatsApp Logic
  const handleShare = () => {
    const text = `*${type} INVOICE*\nCustomer: ${invoice.customerName}\nDate: ${invoice.date}\nTotal: ₹${grandTotal.toFixed(2)}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <button onClick={onBack} className="flex items-center text-gray-600 mb-6 hover:text-gray-900">
        <ArrowLeft size={20} className="mr-2"/> Back to List
      </button>

      {/* THE PAPER BILL UI */}
      <div className="max-w-3xl mx-auto bg-white shadow-xl p-8 rounded-sm border border-gray-200" id="invoice-print">
        
        {/* Header */}
        <div className="flex justify-between items-start border-b pb-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{type === "TAX" ? "TAX INVOICE" : "ESTIMATE / MEMO"}</h1>
            <p className="text-gray-500 text-sm mt-1">{type === "TAX" ? "Original Copy" : "Internal Use Only"}</p>
          </div>
          <div className="text-right">
             <div className="text-gray-600">Invoice #: <span className="font-mono font-bold text-black">{invoice.id.slice(0,8)}</span></div>
             <div className="text-gray-600">Date: <span className="font-bold text-black">{invoice.date}</span></div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="mb-8 p-4 bg-gray-50 rounded">
            <h3 className="text-sm font-bold text-gray-500 uppercase">Bill To</h3>
            <div className="text-xl font-bold text-gray-800">{invoice.customerName}</div>
        </div>

        {/* Table */}
        <table className="w-full mb-8">
          <thead>
            <tr className="bg-gray-800 text-white text-sm">
              <th className="py-2 px-4 text-left">Description</th>
              <th className="py-2 px-4 text-center">Qty</th>
              <th className="py-2 px-4 text-right">Rate</th>
              <th className="py-2 px-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {itemsToShow.map((item, idx) => (
               <tr key={idx} className="border-b">
                 <td className="py-3 px-4">{item.name}</td>
                 <td className="py-3 px-4 text-center">{item.quantity}</td>
                 <td className="py-3 px-4 text-right">{item.rate}</td>
                 <td className="py-3 px-4 text-right font-mono">{(item.quantity * item.rate).toFixed(2)}</td>
               </tr>
            ))}
          </tbody>
        </table>

        {/* Totals Section */}
        <div className="flex justify-end">
            <div className="w-64 space-y-2">
                {/* Extras (Only for Part A) */}
                {showExtras && (
                    <>
                        <div className="flex justify-between text-sm text-gray-600"><span>Transport:</span><span>{invoice.extras.transport}</span></div>
                        <div className="flex justify-between text-sm text-gray-600"><span>Labor:</span><span>{invoice.extras.labor}</span></div>
                        <div className="flex justify-between text-sm text-gray-600"><span>Stand Adv:</span><span>{invoice.extras.standAdvance}</span></div>
                        <div className="h-px bg-gray-300 my-2"></div>
                        <div className="flex justify-between font-bold text-gray-800"><span>Subtotal:</span><span>{subTotal.toFixed(2)}</span></div>
                        <div className="flex justify-between text-sm text-gray-600"><span>GST (18%):</span><span>{gst.toFixed(2)}</span></div>
                    </>
                )}
                
                {/* Final Total */}
                <div className="border-t-2 border-black pt-2 mt-2 flex justify-between text-xl font-bold text-black">
                    <span>Grand Total:</span>
                    <span>₹{grandTotal.toFixed(2)}</span>
                </div>
            </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="max-w-3xl mx-auto mt-6 flex justify-end gap-4">
        <button onClick={handleShare} className="flex items-center px-6 py-3 bg-green-600 text-white font-bold rounded shadow hover:bg-green-700 transition">
            <Share2 className="mr-2" size={20}/> Share on WhatsApp
        </button>
      </div>
    </div>
  );
}