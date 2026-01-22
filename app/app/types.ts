// app/types.ts

export type Item = {
  id: string;
  name: string;
  quantity: number;
  rate: number;
  // New fields for the Paper Bill
  lotId?: string;
  noOfPc?: number;
};

export type Extras = {
  transport: number;
  labor: number;
  standAdvance: number;
};

export type InvoiceData = {
  id: string;
  customerName: string;
  date: string;
  partA: Item[];
  partB: Item[];
  extras: Extras;
};