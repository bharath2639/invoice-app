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

  // --- LOGIC ---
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

  // --- STYLES FOR PAPER LOOK ---
  const borderClass = "border border-gray-600"; // Darker, sharper borders like a printed form
  const inputClass = "w-full h-full p-1 bg-transparent outline-none text-gray-900"; // Invisible inputs that fill the cell

  return (
    <div className="max-w-[210mm] mx-auto bg-white p-8 min-h-screen font-serif text-sm">
      
      {/* 1. PAPER HEADER */}
      <div className={`${borderClass} p-2 mb-2`}>
        <div className="flex border-b border-gray-400 pb-2 mb-2">
            <div className="w-2/3 border-r border-gray-400 pr-2">
                <label className="block text-xs font-bold uppercase text-gray-600">Name of Party (Firm/Person)</label>
                <input 
                  type="text" 
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full text-lg font-bold border-b border-dashed border-gray-400 outline-none"
                  placeholder="Enter Party Name"
                />
            </div>
            <div className="w-1/3 pl-2">
                <label className="block text-xs font-bold uppercase text-gray-600">Date</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full font-bold outline-none"
                />
            </div>
        </div>
        <div className="text-xs text-gray-500 italic">Full Site Address with Pincode (Optional)</div>
      </div>

      {/* 2. PART A (TAXABLE) GRID */}
      <div className="mb-8">
        <h3 className="font-bold bg-gray-200 p-1 border border-gray-600 border-b-0 text-center uppercase tracking-widest">Part A: Taxable Bill</h3>
        <table className={`w-full ${borderClass} border-collapse`}>
          <thead>
            <tr className="bg-gray-100 text-xs text-center font-bold">
              <th className={`p-1 w-10 ${borderClass}`}>SN</th>
              <th className={`p-1 ${borderClass}`}>Description</th>
              <th className={`p-1 w-20 ${borderClass}`}>Qty</th>
              <th className={`p-1 w-24 ${borderClass}`}>Rate (Rs)</th>
              <th className={`p-1 w-28 ${borderClass}`}>Amount (Rs)</th>
              <th className={`p-1 w-8 ${borderClass}`}></th>
            </tr>
          </thead>
          <tbody>
            {partA.map((item, idx) => (
              <tr key={item.id} className="h-8">
                <td className={`text-center ${borderClass}`}>{idx + 1}</td>
                <td className={`${borderClass}`}>
                  <input type="text" className={inputClass} value={item.name} onChange={(e) => handleUpdateItem('A', item.id, 'name', e.target.value)} />
                </td>
                <td className={`${borderClass}`}>
                  <input type="number" className={`${inputClass} text-center`} value={item.quantity || ''} onChange={(e) => handleUpdateItem('A', item.id, 'quantity', Number(e.target.value))} />
                </td>
                <td className={`${borderClass}`}>
                  <input type="number" className={`${inputClass} text-center`} value={item.rate || ''} onChange={(e) => handleUpdateItem('A', item.id, 'rate', Number(e.target.value))} />
                </td>
                <td className={`text-right px-2 font-bold ${borderClass}`}>
                  {(item.quantity * item.rate).toFixed(2)}
                </td>
                <td className={`text-center ${borderClass} bg-red-50 cursor-pointer hover:bg-red-200`} onClick={() => handleDeleteItem('A', item.id)}>
                   <Trash2 size={12} className="mx-auto text-red-500"/>
                </td>
              </tr>
            ))}
            {/* "Add Item" Row styled to look like part of the form */}
            <tr>
                <td colSpan={6} className={`text-center p-1 bg-gray-50 cursor-pointer hover:bg-gray-100 text-blue-600 font-bold ${borderClass}`} onClick={() => handleAddItem('A')}>
                    + Add Row
                </td>
            </tr>
          </tbody>
        </table>

        {/* PART A EXTRAS & TOTALS (Bottom Right Alignment) */}
        <div className="flex justify-end mt-[-1px]">
             <div className={`w-1/2 ${borderClass} border-t-0 text-sm`}>
                 <div className="flex justify-between p-1 border-b border-gray-400">
                    <span className="font-bold">Transport</span>
                    <input type="number" className="w-24 text-right outline-none border-b border-dotted border-gray-400" value={extras.transport || ''} onChange={(e) => setExtras({...extras, transport: Number(e.target.value)})} />
                 </div>
                 <div className="flex justify-between p-1 border-b border-gray-400">
                    <span className="font-bold">Labor</span>
                    <input type="number" className="w-24 text-right outline-none border-b border-dotted border-gray-400" value={extras.labor || ''} onChange={(e) => setExtras({...extras, labor: Number(e.target.value)})} />
                 </div>
                 <div className="flex justify-between p-1 border-b border-gray-400">
                    <span className="font-bold">Stand Adv</span>
                    <input type="number" className="w-24 text-right outline-none border-b border-dotted border-gray-400" value={extras.standAdvance || ''} onChange={(e) => setExtras({...extras, standAdvance: Number(e.target.value)})} />
                 </div>
                 <div className="flex justify-between p-1 border-b border-gray-400 bg-gray-50">
                    <span>Sub Total</span>
                    <span>{subtotalA.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between p-1 border-b border-gray-400 bg-gray-50">
                    <span>GST 18%</span>
                    <span>{gstAmount.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between p-2 font-bold bg-gray-200 text-lg">
                    <span>Grand Total A</span>
                    <span>{grandTotalA.toFixed(2)}</span>
                 </div>
             </div>
        </div>
      </div>

      {/* 3. PART B (NON-TAXABLE) GRID */}
      <div>
        <h3 className="font-bold bg-gray-200 p-1 border border-gray-600 border-b-0 text-center uppercase tracking-widest">Part B: Non-Taxable (Internal)</h3>
        <table className={`w-full ${borderClass} border-collapse`}>
          <thead>
             <tr className="bg-gray-100 text-xs text-center font-bold">
              <th className={`p-1 w-10 ${borderClass}`}>SN</th>
              <th className={`p-1 ${borderClass}`}>Description</th>
              <th className={`p-1 w-20 ${borderClass}`}>Qty</th>
              <th className={`p-1 w-24 ${borderClass}`}>Rate (Rs)</th>
              <th className={`p-1 w-28 ${borderClass}`}>Amount (Rs)</th>
              <th className={`p-1 w-8 ${borderClass}`}></th>
            </tr>
          </thead>
          <tbody>
            {partB.map((item, idx) => (
              <tr key={item.id} className="h-8">
                <td className={`text-center ${borderClass}`}>{idx + 1}</td>
                <td className={`${borderClass}`}>
                  <input type="text" className={inputClass} value={item.name} onChange={(e) => handleUpdateItem('B', item.id, 'name', e.target.value)} />
                </td>
                <td className={`${borderClass}`}>
                  <input type="number" className={`${inputClass} text-center`} value={item.quantity || ''} onChange={(e) => handleUpdateItem('B', item.id, 'quantity', Number(e.target.value))} />
                </td>
                <td className={`${borderClass}`}>
                  <input type="number" className={`${inputClass} text-center`} value={item.rate || ''} onChange={(e) => handleUpdateItem('B', item.id, 'rate', Number(e.target.value))} />
                </td>
                <td className={`text-right px-2 font-bold ${borderClass}`}>
                  {(item.quantity * item.rate).toFixed(2)}
                </td>
                <td className={`text-center ${borderClass} bg-red-50 cursor-pointer hover:bg-red-200`} onClick={() => handleDeleteItem('B', item.id)}>
                   <Trash2 size={12} className="mx-auto text-red-500"/>
                </td>
              </tr>
            ))}
             <tr>
                <td colSpan={6} className={`text-center p-1 bg-gray-50 cursor-pointer hover:bg-gray-100 text-orange-600 font-bold ${borderClass}`} onClick={() => handleAddItem('B')}>
                    + Add Row
                </td>
            </tr>
          </tbody>
        </table>
         <div className="flex justify-end mt-[-1px]">
             <div className={`w-1/2 ${borderClass} border-t-0 text-sm`}>
                 <div className="flex justify-between p-2 font-bold bg-gray-200 text-lg">
                    <span>Grand Total B</span>
                    <span>{grandTotalB.toFixed(2)}</span>
                 </div>
             </div>
        </div>
      </div>
      
    </div>
  );
}