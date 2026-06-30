import type { Money, PurchaseOrder, PurchaseOrderLine } from "@pbss/types";

const VAT = 0.15;

const lkr = (amount: number): Money => ({ amount, currency: "LKR" });

/** Build a fully-consistent line where lineTotal = qty * unitPrice * (1 + taxRate). */
function line(
  id: string,
  itemCode: string,
  description: string,
  quantity: number,
  uom: string,
  unitPrice: number,
): PurchaseOrderLine {
  const net = quantity * unitPrice;
  return {
    id,
    itemCode,
    description,
    quantity,
    uom,
    unitPrice,
    taxRate: VAT,
    lineTotal: net * (1 + VAT),
  };
}

/** Derive subtotal / tax / total Money from a set of lines (taxRate uniform at 15%). */
function totals(lines: PurchaseOrderLine[]): {
  subtotal: Money;
  tax: Money;
  total: Money;
} {
  const subtotal = lines.reduce((s, l) => s + l.quantity * l.unitPrice, 0);
  const tax = subtotal * VAT;
  return { subtotal: lkr(subtotal), tax: lkr(tax), total: lkr(subtotal + tax) };
}

function po(
  partial: Omit<PurchaseOrder, "subtotal" | "tax" | "total">,
): PurchaseOrder {
  return { ...partial, ...totals(partial.lines) };
}

export const purchaseOrders: PurchaseOrder[] = [
  po({
    id: "po-2026-00842",
    number: "PO-2026-00842",
    date: "2026-06-15",
    deliveryDueDate: "2026-07-05",
    status: "Open",
    buyerContact: "Roshan Wickramasinghe — CSE Procurement",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00842-1", "IT-LAP-DELL5440", "Dell Latitude 5440 Business Laptop, i7/16GB/512GB", 6, "Unit", 385000),
      line("pol-00842-2", "IT-MON-DELL24", "Dell P2422H 24\" Full HD Monitor", 6, "Unit", 62500),
      line("pol-00842-3", "IT-DCK-WD19", "Dell WD19S 130W USB-C Docking Station", 6, "Unit", 48000),
    ],
  }),
  po({
    id: "po-2026-00798",
    number: "PO-2026-00798",
    date: "2026-05-28",
    deliveryDueDate: "2026-06-20",
    status: "Partially Received",
    buyerContact: "Roshan Wickramasinghe — CSE Procurement",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00798-1", "LOG-CRT-A4", "Document Archival Cartons (A4, heavy duty)", 200, "Box", 1850),
      line("pol-00798-2", "LOG-PLT-EUR", "Euro Pallets (1200x800mm)", 40, "Unit", 4200),
      line("pol-00798-3", "LOG-WRP-STR", "Stretch Wrap Rolls 500mm", 60, "Roll", 1450),
      line("pol-00798-4", "LOG-LBL-TH", "Thermal Shipping Labels 100x150mm", 30, "Pack", 2200),
    ],
  }),
  po({
    id: "po-2026-00731",
    number: "PO-2026-00731",
    date: "2026-04-10",
    deliveryDueDate: "2026-04-30",
    status: "Closed",
    buyerContact: "Anushka Silva — CSE Administration",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00731-1", "STN-A4-80", "A4 Photocopy Paper 80gsm (Ream)", 500, "Ream", 1320),
      line("pol-00731-2", "STN-TNR-HP", "HP 26X Toner Cartridge (High Yield)", 24, "Unit", 28500),
      line("pol-00731-3", "STN-FLD-LV", "Lever Arch Files A4", 300, "Unit", 480),
    ],
  }),
  po({
    id: "po-2026-00689",
    number: "PO-2026-00689",
    date: "2026-03-22",
    deliveryDueDate: "2026-04-15",
    status: "Cancelled",
    buyerContact: "Anushka Silva — CSE Administration",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00689-1", "LOG-VAN-HIRE", "Daily Delivery Van Hire (with driver)", 22, "Day", 18500),
      line("pol-00689-2", "LOG-FUEL-SUR", "Fuel Surcharge Allowance", 22, "Day", 3200),
    ],
  }),
  po({
    id: "po-2026-00855",
    number: "PO-2026-00855",
    date: "2026-06-22",
    deliveryDueDate: "2026-07-12",
    status: "Open",
    buyerContact: "Roshan Wickramasinghe — CSE Procurement",
    shipToAddress: "Colombo Stock Exchange Data Centre, Pelawatte, Battaramulla",
    lines: [
      line("pol-00855-1", "IT-SRV-R750", "Dell PowerEdge R750 Rack Server", 2, "Unit", 1850000),
      line("pol-00855-2", "IT-UPS-APC3K", "APC Smart-UPS 3000VA Rack-mount", 4, "Unit", 245000),
      line("pol-00855-3", "IT-SW-CAT9K", "Cisco Catalyst 9300 48-Port Switch", 2, "Unit", 1320000),
    ],
  }),
  po({
    id: "po-2026-00812",
    number: "PO-2026-00812",
    date: "2026-06-05",
    deliveryDueDate: "2026-06-28",
    status: "Partially Received",
    buyerContact: "Menaka Gunaratne — CSE Facilities",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00812-1", "FAC-CHR-ERG", "Ergonomic Mesh Office Chairs", 35, "Unit", 42500),
      line("pol-00812-2", "FAC-DSK-STD", "Height-Adjustable Standing Desks", 20, "Unit", 96000),
      line("pol-00812-3", "FAC-PED-3DR", "Mobile Pedestal Drawer Units", 35, "Unit", 18500),
    ],
  }),
  po({
    id: "po-2026-00770",
    number: "PO-2026-00770",
    date: "2026-05-12",
    deliveryDueDate: "2026-06-02",
    status: "Closed",
    buyerContact: "Menaka Gunaratne — CSE Facilities",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00770-1", "SVC-CLN-DEEP", "Quarterly Deep Cleaning Service (per floor)", 8, "Floor", 65000),
      line("pol-00770-2", "SVC-PST-CTRL", "Pest Control Treatment", 1, "Service", 48000),
    ],
  }),
  po({
    id: "po-2026-00824",
    number: "PO-2026-00824",
    date: "2026-06-10",
    deliveryDueDate: "2026-06-25",
    status: "Open",
    buyerContact: "Anushka Silva — CSE Administration",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00824-1", "STN-WB-MAG", "Magnetic Whiteboards 1800x1200mm", 6, "Unit", 32500),
      line("pol-00824-2", "STN-NB-EXEC", "Executive Notebooks (CSE branded)", 250, "Unit", 850),
      line("pol-00824-3", "STN-PEN-PRM", "Premium Rollerball Pens (boxed)", 250, "Unit", 1200),
      line("pol-00824-4", "STN-USB-32", "Branded USB Drives 32GB", 200, "Unit", 1650),
    ],
  }),
  po({
    id: "po-2026-00736",
    number: "PO-2026-00736",
    date: "2026-04-18",
    deliveryDueDate: "2026-05-08",
    status: "Closed",
    buyerContact: "Roshan Wickramasinghe — CSE Procurement",
    shipToAddress: "Colombo Stock Exchange Data Centre, Pelawatte, Battaramulla",
    lines: [
      line("pol-00736-1", "IT-NB-HP840", "HP EliteBook 840 G10 Laptop", 10, "Unit", 412000),
      line("pol-00736-2", "IT-BAG-EXEC", "Executive Laptop Bags", 10, "Unit", 9500),
    ],
  }),
  po({
    id: "po-2026-00861",
    number: "PO-2026-00861",
    date: "2026-06-26",
    deliveryDueDate: "2026-07-18",
    status: "Open",
    buyerContact: "Menaka Gunaratne — CSE Facilities",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00861-1", "LOG-MOV-OFF", "Office Relocation Service (per workstation)", 60, "Station", 7500),
      line("pol-00861-2", "LOG-CRT-MV", "Reusable Moving Crates (hire)", 120, "Crate", 650),
      line("pol-00861-3", "LOG-LAB-PKG", "Professional Packing Labour (per hour)", 80, "Hour", 1450),
    ],
  }),
  po({
    id: "po-2026-00702",
    number: "PO-2026-00702",
    date: "2026-03-30",
    deliveryDueDate: "2026-04-20",
    status: "Cancelled",
    buyerContact: "Anushka Silva — CSE Administration",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00702-1", "STN-SHRED", "Cross-cut Office Shredders", 4, "Unit", 58500),
      line("pol-00702-2", "STN-BIN-SEC", "Secure Document Disposal Bins", 8, "Unit", 12500),
    ],
  }),
  po({
    id: "po-2026-00788",
    number: "PO-2026-00788",
    date: "2026-05-20",
    deliveryDueDate: "2026-06-10",
    status: "Partially Received",
    buyerContact: "Roshan Wickramasinghe — CSE Procurement",
    shipToAddress: "Colombo Stock Exchange Data Centre, Pelawatte, Battaramulla",
    lines: [
      line("pol-00788-1", "IT-NAS-SYN", "Synology RS3621xs+ Rackstation NAS", 1, "Unit", 1485000),
      line("pol-00788-2", "IT-HDD-18TB", "Seagate Exos 18TB Enterprise HDD", 12, "Unit", 98500),
      line("pol-00788-3", "IT-RAM-32G", "32GB DDR4 ECC Memory Module", 4, "Unit", 56000),
    ],
  }),
  po({
    id: "po-2026-00849",
    number: "PO-2026-00849",
    date: "2026-06-18",
    deliveryDueDate: "2026-06-29",
    status: "Open",
    buyerContact: "Menaka Gunaratne — CSE Facilities",
    shipToAddress: "Colombo Stock Exchange, World Trade Center, Echelon Square, Colombo 01",
    lines: [
      line("pol-00849-1", "SVC-AC-MNT", "HVAC Preventive Maintenance Contract (monthly)", 12, "Month", 78000),
      line("pol-00849-2", "SVC-GEN-SRV", "Standby Generator Service", 4, "Service", 95000),
    ],
  }),
];

export function getPurchaseOrder(id: string): PurchaseOrder | undefined {
  return purchaseOrders.find((p) => p.id === id);
}
