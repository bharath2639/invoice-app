"use client";
import { Trash2 } from "lucide-react";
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

// SAFE ID GENERATOR HERE TOO
const generateId = () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      try { return crypto.randomUUID(); } catch(e) {}
    }
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export default function MainBillInput({
  customerName, setCustomerName, date, setDate,
  partA, setPartA, partB, setPartB,
  extras, setExtras,
  grandTotalA, grandTotalB, subtotalA, gstAmount
}: MainBillInputProps) {

  // --- SETTINGS ---
  const TARGET_ROWS_A = 6;
  const TARGET_ROWS_B = 6;

  // --- HANDLERS ---
  const handleAddItem = (section: 'A' | 'B') => {
    // Uses generateId() instead of crypto.randomUUID()
    const newItem: Item = { id: generateId(), name: '', quantity: 0, rate: 0, lotId: '', noOfPc: 0 };
    if (section === 'A') setPartA([...partA, newItem]);
    else setPartB([...partB, newItem]);
  };

  const handleUpdateItem = (section: 'A' | 'B', id: string, field: keyof Item, value: string | number) => {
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

  // --- STYLES ---
  const borderClass = "border border-gray-600"; 
  const inputClass = "w-full h-full px-1 bg-transparent outline-none text-gray-900 font-medium placeholder-gray-400 text-[11px]";
  const headerClass = "bg-gray-100 font-bold text-center text-[9px] uppercase p-0.5 border-r border-gray-600 last:border-r-0 leading-tight";
  const cellClass = `${borderClass} border-t-0 border-b-0 text-[11px] h-[22px]`;
  
  // Helper for empty rows
  const renderEmptyRows = (currentCount: number, targetCount: number) => {
    const rowsToRender = Math.max(0, targetCount - currentCount);
    return [...Array(rowsToRender)].map((_, index) => (
        <tr key={`empty-${index}`} className="h-[22px] border-b border-gray-300">
            <td className={cellClass}></td>
            <td className={cellClass}></td>
            <td className={cellClass}></td>
            <td className={cellClass}></td>
            <td className={cellClass}></td>
            <td className={cellClass}></td>
            <td className={cellClass}></td>
            <td className={cellClass}></td>
        </tr>
    ));
  };

  return (
    <div 
        className="bg-white mx-auto font-serif text-gray-900 overflow-hidden shadow-2xl relative"
        style={{ width: '638px', height: '752px', padding: '10px' }}
    >
      
      {/* 1. COMPACT HEADER */}
      <div className={`${borderClass} p-1 mb-1 h-[65px]`}>
        <div className="flex border-b border-gray-400 pb-1 mb-1 items-end h-[40px]">
            <div className="w-3/4 border-r border-gray-400 pr-2">
                <div className="flex items-center">
                    <label className="font-bold text-[10px] w-24 text-gray-700">Name of Party:</label>
                    <input 
                      type="text" 
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="flex-1 font-bold border-b border-dotted border-gray-400 outline-none uppercase text-sm h-5"
                      placeholder="ENTER PARTY NAME"
                    />
                </div>
            </div>
            <div className="w-1/4 pl-2">
                <div className="flex items-center">
                     <label className="font-bold text-[10px] mr-1">Date:</label>
                     <input 
                      type="date" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="flex-1 font-bold outline-none text-[10px] h-5"
                    />
                </div>
            </div>
        </div>
        <div className="flex items-center">
             <label className="text-[9px] w-24 text-gray-500">Full Address:</label>
             <input type="text" className="flex-1 border-b border-dotted border-gray-400 outline-none text-[10px] h-4" />
        </div>
      </div>

      {/* 2. PART A (TAXABLE) */}
      <div className="flex flex-col">
        <h3 className="font-bold bg-gray-200 border border-gray-600 border-b-0 text-center tracking-widest text-[9px] py-0.5">PART A: TAXABLE</h3>
        <div className="border-b border-gray-600">
            <table className={`w-full ${borderClass} border-b-0 border-collapse table-fixed`}>
            <thead>
                <tr className="bg-gray-50 h-5 border-b border-gray-600">
                <th className={`w-[5%] ${headerClass}`}>SN</th>
                <th className={`w-[30%] ${headerClass}`}>Description</th>
                <th className={`w-[10%] ${headerClass}`}>Lot Id</th>
                <th className={`w-[10%] ${headerClass}`}>Pcs</th>
                <th className={`w-[10%] ${headerClass}`}>Qty</th>
                <th className={`w-[13%] ${headerClass}`}>Rate</th>
                <th className={`w-[15%] ${headerClass}`}>Amount</th>
                <th className={`w-[7%] ${headerClass}`}></th>
                </tr>
            </thead>
            <tbody>
                {partA.map((item, idx) => (
                <tr key={item.id} className="h-[22px] border-b border-gray-400 hover:bg-yellow-50">
                    <td className={`text-center ${cellClass}`}>{idx + 1}</td>
                    <td className={`${cellClass}`}><input type="text" className={inputClass} value={item.name} onChange={(e) => handleUpdateItem('A', item.id, 'name', e.target.value)} /></td>
                    <td className={`${cellClass}`}><input type="text" className={`${inputClass} text-center`} value={item.lotId || ''} onChange={(e) => handleUpdateItem('A', item.id, 'lotId', e.target.value)} /></td>
                    <td className={`${cellClass}`}><input type="number" className={`${inputClass} text-center`} value={item.noOfPc || ''} onChange={(e) => handleUpdateItem('A', item.id, 'noOfPc', Number(e.target.value))} /></td>
                    <td className={`${cellClass}`}><input type="number" className={`${inputClass} text-center`} value={item.quantity || ''} onChange={(e) => handleUpdateItem('A', item.id, 'quantity', Number(e.target.value))} /></td>
                    <td className={`${cellClass}`}><input type="number" className={`${inputClass} text-center`} value={item.rate || ''} onChange={(e) => handleUpdateItem('A', item.id, 'rate', Number(e.target.value))} /></td>
                    <td className={`text-right px-1 font-bold ${cellClass}`}>{(item.quantity * item.rate).toFixed(2)}</td>
                    <td className={`text-center ${cellClass} cursor-pointer`} onClick={() => handleDeleteItem('A', item.id)}><Trash2 size={9} className="mx-auto text-red-500"/></td>
                </tr>
                ))}
                
                {renderEmptyRows(partA.length, TARGET_ROWS_A)}

                <tr className="h-5">
                    <td colSpan={8} className="text-center bg-gray-50 cursor-pointer text-blue-600 hover:bg-blue-100 font-bold text-[9px]" onClick={() => handleAddItem('A')}>+ Add Row</td>
                </tr>
            </tbody>
            </table>
        </div>

        {/* BOTTOM SECTION PART A */}
        <div className="flex border border-gray-600 border-t-0 text-[10px] h-[120px]">
             <div className="w-1/2 p-1 border-r border-gray-600 flex flex-col justify-between">
                 <div>
                     <h4 className="font-bold text-[9px] mb-1">Advance Received</h4>
                     <table className="w-full border border-gray-400 text-[9px]">
                        <thead><tr className="bg-gray-100 h-4"><th className="border border-gray-400">Date</th><th className="border border-gray-400">Mode</th><th className="border border-gray-400">Amt</th></tr></thead>
                        <tbody>
                            {[1,2,3].map(i => (
                                <tr key={i} className="h-4"><td className="border border-gray-400"></td><td className="border border-gray-400"></td><td className="border border-gray-400"></td></tr>
                            ))}
                        </tbody>
                     </table>
                 </div>
                 <div className="text-[9px] flex justify-between mt-1"><span>Sign: ________</span></div>
             </div>

             <div className="w-1/2">
                 <div className="flex justify-between px-2 py-0.5 border-b border-gray-300 h-5"><span>Transport</span><input type="number" className="w-16 text-right outline-none bg-gray-50 h-full" placeholder="0" value={extras.transport || ''} onChange={(e) => setExtras({...extras, transport: Number(e.target.value)})} /></div>
                 <div className="flex justify-between px-2 py-0.5 border-b border-gray-300 h-5"><span>Labor</span><input type="number" className="w-16 text-right outline-none bg-gray-50 h-full" placeholder="0" value={extras.labor || ''} onChange={(e) => setExtras({...extras, labor: Number(e.target.value)})} /></div>
                 <div className="flex justify-between px-2 py-0.5 border-b border-gray-300 h-5"><span>Stand Adv</span><input type="number" className="w-16 text-right outline-none bg-gray-50 h-full" placeholder="0" value={extras.standAdvance || ''} onChange={(e) => setExtras({...extras, standAdvance: Number(e.target.value)})} /></div>
                 <div className="flex justify-between px-2 py-0.5 border-b border-gray-400 bg-gray-100 h-5"><span>Sub Total</span><span>{subtotalA.toFixed(2)}</span></div>
                 <div className="flex justify-between px-2 py-0.5 border-b border-gray-400 bg-gray-100 h-5"><span>GST 18%</span><span>{gstAmount.toFixed(2)}</span></div>
                 <div className="flex justify-between px-2 py-1 font-bold bg-gray-300 text-xs h-6 items-center"><span>TOTAL A</span><span>₹{grandTotalA.toFixed(2)}</span></div>
             </div>
        </div>
      </div>

      {/* 3. PART B (NON-TAXABLE) */}
      <div className="flex flex-col mt-1">
        <h3 className="font-bold bg-gray-200 border border-gray-600 border-b-0 text-center tracking-widest text-[9px] py-0.5">PART B: NON-TAXABLE</h3>
        <div className="border-b border-gray-600">
            <table className={`w-full ${borderClass} border-b-0 border-collapse table-fixed`}>
            <thead>
                <tr className="bg-gray-50 h-5 border-b border-gray-600">
                <th className={`w-[5%] ${headerClass}`}>SN</th>
                <th className={`w-[30%] ${headerClass}`}>Description</th>
                <th className={`w-[10%] ${headerClass}`}>Lot Id</th>
                <th className={`w-[10%] ${headerClass}`}>Pcs</th>
                <th className={`w-[10%] ${headerClass}`}>Qty</th>
                <th className={`w-[13%] ${headerClass}`}>Rate</th>
                <th className={`w-[15%] ${headerClass}`}>Amount</th>
                <th className={`w-[7%] ${headerClass}`}></th>
                </tr>
            </thead>
            <tbody>
                {partB.map((item, idx) => (
                <tr key={item.id} className="h-[22px] border-b border-gray-400 hover:bg-orange-50">
                    <td className={`text-center ${cellClass}`}>{idx + 1}</td>
                    <td className={`${cellClass}`}><input type="text" className={inputClass} value={item.name} onChange={(e) => handleUpdateItem('B', item.id, 'name', e.target.value)} /></td>
                    <td className={`${cellClass}`}><input type="text" className={`${inputClass} text-center`} value={item.lotId || ''} onChange={(e) => handleUpdateItem('B', item.id, 'lotId', e.target.value)} /></td>
                    <td className={`${cellClass}`}><input type="number" className={`${inputClass} text-center`} value={item.noOfPc || ''} onChange={(e) => handleUpdateItem('B', item.id, 'noOfPc', Number(e.target.value))} /></td>
                    <td className={`${cellClass}`}><input type="number" className={`${inputClass} text-center`} value={item.quantity || ''} onChange={(e) => handleUpdateItem('B', item.id, 'quantity', Number(e.target.value))} /></td>
                    <td className={`${cellClass}`}><input type="number" className={`${inputClass} text-center`} value={item.rate || ''} onChange={(e) => handleUpdateItem('B', item.id, 'rate', Number(e.target.value))} /></td>
                    <td className={`text-right px-1 font-bold ${cellClass}`}>{(item.quantity * item.rate).toFixed(2)}</td>
                    <td className={`text-center ${cellClass} cursor-pointer`} onClick={() => handleDeleteItem('B', item.id)}><Trash2 size={9} className="mx-auto text-red-500"/></td>
                </tr>
                ))}
                
                {renderEmptyRows(partB.length, TARGET_ROWS_B)}

                 <tr className="h-5">
                    <td colSpan={8} className="text-center bg-gray-50 cursor-pointer text-orange-600 hover:bg-orange-100 font-bold text-[9px]" onClick={() => handleAddItem('B')}>+ Add Row</td>
                </tr>
            </tbody>
            </table>
        </div>
         <div className="flex justify-end border border-gray-600 border-t-0">
             <div className="w-1/2">
                 <div className="flex justify-between px-2 py-1 font-bold bg-gray-300 text-xs items-center h-6"><span>TOTAL B</span><span>₹{grandTotalB.toFixed(2)}</span></div>
             </div>
        </div>
      </div>
      
    </div>
  );
}