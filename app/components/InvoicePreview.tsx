"use client";
import { ArrowLeft, Share2 } from "lucide-react";
import { InvoiceData, Item } from "../app/types";

interface InvoicePreviewProps {
  invoice: InvoiceData;
  type: "TAX" | "INTERNAL";
  onBack: () => void;
}

export default function InvoicePreview({ invoice, type, onBack }: InvoicePreviewProps) {
  
  // --- SETTINGS ---
  const TARGET_ROWS_A = 6;
  const TARGET_ROWS_B = 6;
  
  // --- VISIBILITY LOGIC ---
  const showPartA = type === "TAX";
  const showPartB = type === "INTERNAL";

  // --- CALCULATIONS ---
  const calculateTotal = (items: Item[]) => items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);

  // Part A Totals
  const totalA_Items = calculateTotal(invoice.partA);
  const extrasTotal = invoice.extras.transport + invoice.extras.labor + invoice.extras.standAdvance;
  const subTotalA = totalA_Items + extrasTotal;
  const gstA = subTotalA * 0.18;
  const grandTotalA = subTotalA + gstA;

  // Part B Totals
  const grandTotalB = calculateTotal(invoice.partB);

  // --- STYLES ---
  const borderClass = "border border-gray-600"; 
  const textClass = "w-full h-full px-1 text-gray-900 font-medium text-[11px] flex items-center";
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

  // WhatsApp Share
  const handleShare = () => {
    const total = type === "TAX" ? grandTotalA : grandTotalB;
    const text = `*INVOICE (${type})*\nCustomer: ${invoice.customerName}\nDate: ${invoice.date}\nTotal: ₹${total.toFixed(2)}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8">
      
      {/* TOOLBAR */}
      <div className="w-[638px] flex justify-between items-center mb-4">
        <button onClick={onBack} className="flex items-center text-gray-600 hover:text-black">
          <ArrowLeft size={20} className="mr-2"/> Back
        </button>
        <button onClick={handleShare} className="flex items-center bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700">
          <Share2 size={16} className="mr-2"/> Share WhatsApp
        </button>
      </div>

      {/* --- EXACT PREVIEW (638x752) --- */}
      <div 
        className="bg-white font-serif text-gray-900 overflow-hidden shadow-2xl relative"
        style={{ width: '638px', height: '752px', padding: '10px' }}
      >
        
        {/* 1. HEADER */}
        <div className={`${borderClass} p-1 mb-1 h-[65px]`}>
          <div className="flex border-b border-gray-400 pb-1 mb-1 items-end h-[40px]">
              <div className="w-3/4 border-r border-gray-400 pr-2 flex items-center">
                  <span className="font-bold text-[10px] w-24 text-gray-700">Name of Party:</span>
                  <span className="font-bold border-b border-dotted border-gray-400 uppercase text-sm h-5 flex-1">{invoice.customerName}</span>
              </div>
              <div className="w-1/4 pl-2 flex items-center">
                   <span className="font-bold text-[10px] mr-1">Date:</span>
                   <span className="font-bold text-[10px] h-5 flex-1">{invoice.date}</span>
              </div>
          </div>
          <div className="flex items-center">
               <span className="text-[9px] w-24 text-gray-500">Full Address:</span>
               <span className="flex-1 border-b border-dotted border-gray-400 text-[10px] h-4"></span>
          </div>
        </div>

        {/* 2. PART A (TAXABLE) */}
        {/* We use opacity to "hide" sections visually if they aren't part of the selected invoice type, but keep structure */}
        <div className={`flex flex-col ${!showPartA ? 'opacity-25 grayscale' : ''}`}>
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
                  {invoice.partA.map((item: Item, idx: number) => (
                  <tr key={idx} className="h-[22px] border-b border-gray-400">
                      <td className={`text-center ${cellClass}`}>{idx + 1}</td>
                      <td className={cellClass}><div className={textClass}>{item.name}</div></td>
                      <td className={cellClass}><div className={`${textClass} justify-center`}>{item.lotId}</div></td>
                      <td className={cellClass}><div className={`${textClass} justify-center`}>{item.noOfPc}</div></td>
                      <td className={cellClass}><div className={`${textClass} justify-center`}>{item.quantity}</div></td>
                      <td className={cellClass}><div className={`${textClass} justify-center`}>{item.rate}</div></td>
                      <td className={`text-right ${cellClass}`}><div className={`${textClass} justify-end font-bold`}>{(item.quantity * item.rate).toFixed(2)}</div></td>
                      <td className={cellClass}></td>
                  </tr>
                  ))}
                  {renderEmptyRows(invoice.partA.length, TARGET_ROWS_A)}
                  <tr className="h-5"><td colSpan={8}></td></tr>
              </tbody>
              </table>
          </div>

          <div className="flex border border-gray-600 border-t-0 text-[10px] h-[120px]">
               <div className="w-1/2 p-1 border-r border-gray-600 flex flex-col justify-between">
                   <div>
                       <h4 className="font-bold text-[9px] mb-1">Advance Received</h4>
                       <table className="w-full border border-gray-400 text-[9px]">
                          <thead><tr className="bg-gray-100 h-4"><th className="border border-gray-400">Date</th><th className="border border-gray-400">Mode</th><th className="border border-gray-400">Amt</th></tr></thead>
                          <tbody>{[1,2,3].map(i => (<tr key={i} className="h-4"><td className="border border-gray-400"></td><td className="border border-gray-400"></td><td className="border border-gray-400"></td></tr>))}</tbody>
                       </table>
                   </div>
                   <div className="text-[9px] flex justify-between mt-1"><span>Sign: ________</span></div>
               </div>

               <div className="w-1/2">
                   <div className="flex justify-between px-2 py-0.5 border-b border-gray-300 h-5"><span>Transport</span><span className="font-mono">{invoice.extras.transport}</span></div>
                   <div className="flex justify-between px-2 py-0.5 border-b border-gray-300 h-5"><span>Labor</span><span className="font-mono">{invoice.extras.labor}</span></div>
                   <div className="flex justify-between px-2 py-0.5 border-b border-gray-300 h-5"><span>Stand Adv</span><span className="font-mono">{invoice.extras.standAdvance}</span></div>
                   <div className="flex justify-between px-2 py-0.5 border-b border-gray-400 bg-gray-100 h-5"><span>Sub Total</span><span>{subTotalA.toFixed(2)}</span></div>
                   <div className="flex justify-between px-2 py-0.5 border-b border-gray-400 bg-gray-100 h-5"><span>GST 18%</span><span>{gstA.toFixed(2)}</span></div>
                   <div className="flex justify-between px-2 py-1 font-bold bg-gray-300 text-xs h-6 items-center"><span>TOTAL A</span><span>₹{grandTotalA.toFixed(2)}</span></div>
               </div>
          </div>
        </div>

        {/* 3. PART B (NON-TAXABLE) */}
        <div className={`flex flex-col mt-1 ${!showPartB ? 'opacity-25 grayscale' : ''}`}>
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
                  {invoice.partB.map((item: Item, idx: number) => (
                  <tr key={idx} className="h-[22px] border-b border-gray-400">
                      <td className={`text-center ${cellClass}`}>{idx + 1}</td>
                      <td className={cellClass}><div className={textClass}>{item.name}</div></td>
                      <td className={cellClass}><div className={`${textClass} justify-center`}>{item.lotId}</div></td>
                      <td className={cellClass}><div className={`${textClass} justify-center`}>{item.noOfPc}</div></td>
                      <td className={cellClass}><div className={`${textClass} justify-center`}>{item.quantity}</div></td>
                      <td className={cellClass}><div className={`${textClass} justify-center`}>{item.rate}</div></td>
                      <td className={`text-right ${cellClass}`}><div className={`${textClass} justify-end font-bold`}>{(item.quantity * item.rate).toFixed(2)}</div></td>
                      <td className={cellClass}></td>
                  </tr>
                  ))}
                  {renderEmptyRows(invoice.partB.length, TARGET_ROWS_B)}
                  <tr className="h-5"><td colSpan={8}></td></tr>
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
    </div>
  );
}