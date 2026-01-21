"use client";
import { Plus, Trash2 } from "lucide-react";
import { Item, Extras } from "../app/types";

interface MainBillInputProps {
  customerName: string;
  setCustomerName: (val: string) => void;
  date: string;
  setDate: (val: string) => void;
  partA: Item[];
  setPartA: (items: Item[]) => void;
  partB: Item[];
  setPartB: (items: Item[]) => void;
  extras: Extras;
  setExtras: (extras: Extras) => void;
  grandTotalA: number;
  grandTotalB: number;
  subtotalA: number;
  gstAmount: number;
}

export default function MainBillInput({
  customerName, setCustomerName, date, setDate,
  partA, setPartA, partB, setPartB,
  extras, setExtras,
  grandTotalA, grandTotalB, subtotalA, gstAmount
}: MainBillInputProps) {

  // --- HANDLERS ---
  const handleAddItem = (section: 'A' | 'B') => {
    const newItem = { id: crypto.randomUUID(), name: '', quantity: 0, rate: 0 };
    if (section === 'A') setPartA([...partA, newItem]);
    else setPartB([...partB, newItem]);
  };

  const handleUpdateItem = (section: 'A' | 'B', id: string, field: keyof Item, value: any) => {
    const updater = (items: Item[]) => items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    );
    if (section === 'A') setPartA(updater(partA));
    else setPartB(updater(partB));
  };

  const handleDeleteItem = (section: 'A' | 'B', id: string) => {
     if (section === 'A') setPartA(partA.filter(i => i.id !== id));
     else setPartB(partB.filter(i => i.id !== id));
  }

  // Common Input Style for clean, visible boxes
  const inputStyle = "w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white placeholder-gray-400";
  const tableInputStyle = "w-full border border-gray-200 rounded px-2 py-1 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-gray-400";

  return (
    <div className="space-y-8 p-8 bg-white rounded-xl shadow-lg border border-gray-100">
      
      {/* HEADER / CUSTOMER DETAILS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Customer Name</label>
          <input 
            type="text" 
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className={inputStyle}
            placeholder="Enter Client Name"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Billing Date</label>
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputStyle}
          />
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* --- PART A: TAXABLE --- */}
      <section className="bg-blue-50 rounded-xl p-6 border border-blue-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-blue-900">Part A: Taxable Items</h2>
          <span className="text-xs font-semibold bg-blue-200 text-blue-800 px-3 py-1 rounded-full shadow-sm">GST (18%) Applies</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="text-sm font-semibold text-blue-800 border-b border-blue-200">
                <th className="py-3 text-left w-[40%]">Item Description</th>
                <th className="py-3 w-[15%] text-center">Qty</th>
                <th className="py-3 w-[20%] text-center">Rate (₹)</th>
                <th className="py-3 w-[20%] text-right pr-4">Amount</th>
                <th className="py-3 w-[5%]"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-200/50">
              {partA.map((item) => (
                <tr key={item.id} className="group hover:bg-blue-100/50 transition-colors">
                  <td className="p-2">
                    <input 
                      type="text" 
                      className={tableInputStyle} 
                      placeholder="e.g. Plywood Sheet" 
                      value={item.name} 
                      onChange={(e) => handleUpdateItem('A', item.id, 'name', e.target.value)} 
                    />
                  </td>
                  <td className="p-2">
                    <input 
                      type="number" 
                      className={`${tableInputStyle} text-center`} 
                      placeholder="0" 
                      value={item.quantity || ''} 
                      onChange={(e) => handleUpdateItem('A', item.id, 'quantity', Number(e.target.value))} 
                    />
                  </td>
                  <td className="p-2">
                    <input 
                      type="number" 
                      className={`${tableInputStyle} text-center`} 
                      placeholder="0.00" 
                      value={item.rate || ''} 
                      onChange={(e) => handleUpdateItem('A', item.id, 'rate', Number(e.target.value))} 
                    />
                  </td>
                  <td className="p-2 text-right font-mono font-medium text-gray-800 pr-4">
                    {(item.quantity * item.rate).toFixed(2)}
                  </td>
                  <td className="p-2 text-center">
                    <button onClick={() => handleDeleteItem('A', item.id)} className="text-red-400 hover:text-red-600 p-1 hover:bg-red-50 rounded transition-colors">
                      <Trash2 size={18}/>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <button onClick={() => handleAddItem('A')} className="mt-4 flex items-center text-sm font-bold text-blue-600 hover:text-blue-800 hover:bg-blue-100 px-3 py-2 rounded transition-colors">
          <Plus size={18} className="mr-1"/> Add New Item
        </button>

        {/* EXTRAS */}
        <div className="mt-8 pt-6 border-t border-blue-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="text-xs font-bold text-blue-800 uppercase tracking-wide">Transport Charges</label>
              <input type="number" className="mt-1 w-full border border-blue-200 rounded p-2 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0" value={extras.transport || ''} onChange={(e) => setExtras({...extras, transport: Number(e.target.value)})} />
            </div>
            <div>
              <label className="text-xs font-bold text-blue-800 uppercase tracking-wide">Labor Charges</label>
              <input type="number" className="mt-1 w-full border border-blue-200 rounded p-2 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0" value={extras.labor || ''} onChange={(e) => setExtras({...extras, labor: Number(e.target.value)})} />
            </div>
            <div>
              <label className="text-xs font-bold text-blue-800 uppercase tracking-wide">Stand Advance</label>
              <input type="number" className="mt-1 w-full border border-blue-200 rounded p-2 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0" value={extras.standAdvance || ''} onChange={(e) => setExtras({...extras, standAdvance: Number(e.target.value)})} />
            </div>
        </div>

        {/* SUMMARY BLOCK */}
        <div className="mt-6 flex justify-end">
          <div className="w-64 bg-white p-4 rounded-lg shadow-sm border border-blue-100 space-y-2">
            <div className="flex justify-between text-gray-600 text-sm"><span>Subtotal:</span><span>{subtotalA.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-600 text-sm"><span>GST (18%):</span><span>{gstAmount.toFixed(2)}</span></div>
            <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-blue-900 text-lg">
              <span>Total A:</span>
              <span>₹{grandTotalA.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- PART B: NON-TAXABLE --- */}
      <section className="bg-orange-50 rounded-xl p-6 border border-orange-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-orange-900">Part B: Non-Taxable Items</h2>
          <span className="text-xs font-semibold bg-orange-200 text-orange-900 px-3 py-1 rounded-full shadow-sm">Internal / Cash</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="text-sm font-semibold text-orange-800 border-b border-orange-200">
                <th className="py-3 text-left w-[40%]">Item Description</th>
                <th className="py-3 w-[15%] text-center">Qty</th>
                <th className="py-3 w-[20%] text-center">Rate (₹)</th>
                <th className="py-3 w-[20%] text-right pr-4">Amount</th>
                <th className="py-3 w-[5%]"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-orange-200/50">
              {partB.map((item) => (
                <tr key={item.id} className="group hover:bg-orange-100/50 transition-colors">
                  <td className="p-2">
                    <input 
                      type="text" 
                      className={tableInputStyle} 
                      placeholder="Item Name" 
                      value={item.name} 
                      onChange={(e) => handleUpdateItem('B', item.id, 'name', e.target.value)} 
                    />
                  </td>
                  <td className="p-2">
                    <input 
                      type="number" 
                      className={`${tableInputStyle} text-center`} 
                      placeholder="0" 
                      value={item.quantity || ''} 
                      onChange={(e) => handleUpdateItem('B', item.id, 'quantity', Number(e.target.value))} 
                    />
                  </td>
                  <td className="p-2">
                    <input 
                      type="number" 
                      className={`${tableInputStyle} text-center`} 
                      placeholder="0.00" 
                      value={item.rate || ''} 
                      onChange={(e) => handleUpdateItem('B', item.id, 'rate', Number(e.target.value))} 
                    />
                  </td>
                  <td className="p-2 text-right font-mono font-medium text-gray-800 pr-4">
                    {(item.quantity * item.rate).toFixed(2)}
                  </td>
                  <td className="p-2 text-center">
                    <button onClick={() => handleDeleteItem('B', item.id)} className="text-red-400 hover:text-red-600 p-1 hover:bg-red-50 rounded transition-colors">
                      <Trash2 size={18}/>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button onClick={() => handleAddItem('B')} className="mt-4 flex items-center text-sm font-bold text-orange-600 hover:text-orange-800 hover:bg-orange-100 px-3 py-2 rounded transition-colors">
          <Plus size={18} className="mr-1"/> Add New Item
        </button>
        
        <div className="mt-6 flex justify-end">
             <div className="bg-white px-6 py-3 rounded-lg shadow-sm border border-orange-200">
                <span className="text-gray-600 mr-4">Total B:</span>
                <span className="text-xl font-bold text-orange-900">₹{grandTotalB.toFixed(2)}</span>
             </div>
        </div>
      </section>
    </div>
  );
}