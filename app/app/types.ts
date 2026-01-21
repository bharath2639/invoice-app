// app/types.ts

export type Item = {
  id: string;
  name: string;
  quantity: number;
  rate: number;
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
  partA: Item[]; // Taxable
  partB: Item[]; // Non-Taxable
  extras: Extras;
};