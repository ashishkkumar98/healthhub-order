export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";
export type OrderStage =
  | "accepted"
  | "packed"
  | "out_for_delivery"
  | "pending_dispatch"
  | "delivered";

export interface Pharmacy {
  id: string;
  name: string;
}

export interface Listing {
  id: string;
  name: string;
  generic: string;
  pharmacyId: string;
  price: number;
  stock: StockStatus;
  categorySlug: string;
}

export interface Category {
  slug: string;
  name: string;
  icon: "pain" | "diabetes" | "heart" | "vitamins" | "baby" | "skin";
}

export interface TimelineNode {
  stage: OrderStage;
  label: string;
  timestamp: string | null;
  complete: boolean;
}

export interface OrderSeller {
  sellerLabel: string;
  pharmacyName: string;
  status: string;
  timeline: TimelineNode[];
}

export interface Order {
  id: string;
  number: string;
  placedOn: string;
  amount: number;
  status: "processing" | "delivered";
  subtotal: number;
  discount: number;
  delivery: number;
  sellers: OrderSeller[];
}

export interface RefillItem {
  id: string;
  name: string;
  lastOrdered: string;
  pharmacyId: string;
  price: number;
}

export interface FamilyProfile {
  id: string;
  name: string;
}

export const familyProfiles: FamilyProfile[] = [
  { id: "p1", name: "Sanu" },
  { id: "p2", name: "Meera" },
  { id: "p3", name: "Rajan" },
];

export const pharmacies: Pharmacy[] = [
  { id: "ph-a", name: "Pharmacy A" },
  { id: "ph-b", name: "Pharmacy B" },
  { id: "ph-c", name: "Pharmacy C" },
  { id: "ph-d", name: "Pharmacy D" },
];

export const pharmacyName = (id: string) =>
  pharmacies.find((p) => p.id === id)?.name ?? "Pharmacy";

export const categories: Category[] = [
  { slug: "pain-relief", name: "Pain Relief", icon: "pain" },
  { slug: "diabetes", name: "Diabetes", icon: "diabetes" },
  { slug: "heart-care", name: "Heart Care", icon: "heart" },
  { slug: "vitamins", name: "Vitamins", icon: "vitamins" },
  { slug: "baby-care", name: "Baby Care", icon: "baby" },
  { slug: "skin-care", name: "Skin Care", icon: "skin" },
];

export const medicines: Listing[] = [
  {
    id: "l1",
    name: "Paracetamol 650 mg",
    generic: "Paracetamol",
    pharmacyId: "ph-a",
    price: 40.5,
    stock: "in_stock",
    categorySlug: "pain-relief",
  },
  {
    id: "l2",
    name: "Paracetamol 650 mg",
    generic: "Paracetamol",
    pharmacyId: "ph-b",
    price: 42.0,
    stock: "low_stock",
    categorySlug: "pain-relief",
  },
  {
    id: "l3",
    name: "Paracetamol 650 mg",
    generic: "Paracetamol",
    pharmacyId: "ph-c",
    price: 41.2,
    stock: "in_stock",
    categorySlug: "pain-relief",
  },
  {
    id: "l4",
    name: "Dolo 650 Tablet",
    generic: "Paracetamol",
    pharmacyId: "ph-a",
    price: 40.3,
    stock: "in_stock",
    categorySlug: "pain-relief",
  },
  {
    id: "l5",
    name: "Dolo 650 Tablet",
    generic: "Paracetamol",
    pharmacyId: "ph-d",
    price: 41.0,
    stock: "low_stock",
    categorySlug: "pain-relief",
  },
  {
    id: "l6",
    name: "Crocin Advance",
    generic: "Paracetamol",
    pharmacyId: "ph-c",
    price: 52.0,
    stock: "in_stock",
    categorySlug: "pain-relief",
  },
  {
    id: "l7",
    name: "Metformin 500 mg",
    generic: "Metformin",
    pharmacyId: "ph-a",
    price: 68.0,
    stock: "in_stock",
    categorySlug: "diabetes",
  },
  {
    id: "l8",
    name: "Metformin 500 mg",
    generic: "Metformin",
    pharmacyId: "ph-b",
    price: 71.5,
    stock: "low_stock",
    categorySlug: "diabetes",
  },
  {
    id: "l9",
    name: "Atorvastatin 10 mg",
    generic: "Atorvastatin",
    pharmacyId: "ph-c",
    price: 96.0,
    stock: "in_stock",
    categorySlug: "heart-care",
  },
  {
    id: "l10",
    name: "Vitamin C 500 mg",
    generic: "Ascorbic acid",
    pharmacyId: "ph-b",
    price: 120.0,
    stock: "in_stock",
    categorySlug: "vitamins",
  },
  {
    id: "l11",
    name: "Vitamin D3 60K",
    generic: "Cholecalciferol",
    pharmacyId: "ph-a",
    price: 88.0,
    stock: "low_stock",
    categorySlug: "vitamins",
  },
  {
    id: "l12",
    name: "Baby Gripe Water",
    generic: "Dill oil blend",
    pharmacyId: "ph-d",
    price: 95.0,
    stock: "in_stock",
    categorySlug: "baby-care",
  },
  {
    id: "l13",
    name: "Moisturising Lotion",
    generic: "Ceramide complex",
    pharmacyId: "ph-c",
    price: 265.0,
    stock: "in_stock",
    categorySlug: "skin-care",
  },
];

export const orders: Order[] = [
  {
    id: "250001",
    number: "ORD250001",
    placedOn: "18 May 2025",
    amount: 212,
    status: "processing",
    subtotal: 201,
    discount: 30,
    delivery: 41,
    sellers: [
      {
        sellerLabel: "Seller 1",
        pharmacyName: "HealthPlus Pharmacy",
        status: "Accepted",
        timeline: [
          {
            stage: "accepted",
            label: "Accepted",
            timestamp: "18 May, 10:30 AM",
            complete: true,
          },
          { stage: "packed", label: "Packed", timestamp: "18 May, 02:15 PM", complete: true },
          {
            stage: "out_for_delivery",
            label: "Out for delivery",
            timestamp: "18 May, 04:45 PM",
            complete: true,
          },
        ],
      },
      {
        sellerLabel: "Seller 2",
        pharmacyName: "CareWell Pharmacy",
        status: "Accepted",
        timeline: [
          {
            stage: "accepted",
            label: "Accepted",
            timestamp: "18 May, 11:00 AM",
            complete: true,
          },
          { stage: "packed", label: "Packed", timestamp: "18 May, 03:00 PM", complete: true },
          {
            stage: "pending_dispatch",
            label: "Pending dispatch",
            timestamp: null,
            complete: false,
          },
        ],
      },
    ],
  },
  {
    id: "250002",
    number: "ORD250002",
    placedOn: "16 May 2025",
    amount: 680,
    status: "delivered",
    subtotal: 669,
    discount: 30,
    delivery: 41,
    sellers: [
      {
        sellerLabel: "Seller 1",
        pharmacyName: "HealthPlus Pharmacy",
        status: "Delivered",
        timeline: [
          {
            stage: "accepted",
            label: "Accepted",
            timestamp: "16 May, 09:10 AM",
            complete: true,
          },
          { stage: "packed", label: "Packed", timestamp: "16 May, 11:40 AM", complete: true },
          {
            stage: "delivered",
            label: "Delivered",
            timestamp: "16 May, 05:20 PM",
            complete: true,
          },
        ],
      },
    ],
  },
];

export const refillItems: RefillItem[] = [
  {
    id: "r1",
    name: "Paracetamol",
    lastOrdered: "10 days ago",
    pharmacyId: "ph-a",
    price: 40.5,
  },
  { id: "r2", name: "Vitamin C", lastOrdered: "20 days ago", pharmacyId: "ph-b", price: 120 },
];

export const deliveryAddress = {
  label: "Home",
  line: "123, Green Park Apartment, MG Road, Bengaluru - 560001, Karnataka, India",
  phone: "+91 98765 43210",
};
