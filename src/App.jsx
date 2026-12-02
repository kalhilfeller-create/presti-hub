import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  ClipboardList,
  Users,
  Settings,
  Plus,
  Search,
  Copy,
  Check,
  Trash2,
  Download,
  Sparkles,
  Car,
  Shirt,
  Sofa,
  Phone,
  CheckCircle2,
  Clock,
  PackageCheck,
  TrendingUp,
} from "lucide-react";

const STORAGE_KEY = "presti_hub_multi_services_v1";

const DEFAULT_SERVICES = [
  {
    id: "srv-1",
    category: "pressing",
    name: "Chemise / Haut (Lavage & Repassage)",
    unit: "pièce",
    price: 1500,
    active: true,
  },
  {
    id: "srv-2",
    category: "pressing",
    name: "Costume complet (Nettoyage & Repassage)",
    unit: "ensemble",
    price: 4500,
    active: true,
  },
  {
    id: "srv-3",
    category: "pressing",
    name: "Tenue traditionnelle / Boubou / Grand ensemble",
    unit: "tenue",
    price: 3500,
    active: true,
  },
  {
    id: "srv-4",
    category: "pressing",
    name: "Robe / Tissu délicat (Soin & Repassage)",
    unit: "pièce",
    price: 2500,
    active: true,
  },
  {
    id: "srv-5",
    category: "lavage",
    name: "Lavage complet Berline (Intérieur + Extérieur)",
    unit: "véhicule",
    price: 5000,
    active: true,
  },
  {
    id: "srv-6",
    category: "lavage",
    name: "Lavage complet SUV / 4x4 (Intérieur + Extérieur)",
    unit: "véhicule",
    price: 7500,
    active: true,
  },
  {
    id: "srv-7",
    category: "lavage",
    name: "Shampooing intérieur + Traitement sièges",
    unit: "véhicule",
    price: 12000,
    active: true,
  },
  {
    id: "srv-8",
    category: "lavage",
    name: "Lavage Moto",
    unit: "moto",
    price: 1500,
    active: true,
  },
  {
    id: "srv-9",
    category: "nettoyage",
    name: "Nettoyage Canapé / Fauteuil (Injection-Extraction)",
    unit: "place",
    price: 5000,
    active: true,
  },
  {
    id: "srv-10",
    category: "nettoyage",
    name: "Nettoyage Tapis / Moquette",
    unit: "m²",
    price: 2500,
    active: true,
  },
  {
    id: "srv-11",
    category: "nettoyage",
    name: "Nettoyage Vitres & Baies vitrées",
    unit: "m²",
    price: 2000,
    active: true,
  },
  {
    id: "srv-12",
    category: "nettoyage",
    name: "Nettoyage en profondeur Domicile / Bureau",
    unit: "forfait",
    price: 25000,
    active: true,
  },
];

const DEFAULT_CUSTOMERS = [
  {
    id: "cli-1",
    name: "Awa Kouassi",
    phone: "+225 07 00 11 22 33",
    address: "Quartier Commerce",
    loyaltyPoints: 140,
  },
  {
    id: "cli-2",
    name: "Moussa Koné",
    phone: "+225 05 44 55 66 77",
    address: "Résidentiel",
    loyaltyPoints: 220,
  },
  {
    id: "cli-3",
    name: "Clarisse Bamba",
    phone: "+225 01 88 99 00 11",
    address: "Centre-ville",
    loyaltyPoints: 95,
  },
];

const todayIso = () => new Date().toISOString().slice(0, 10);

const formatFCFA = (amount) =>
  `${Number(amount || 0).toLocaleString("fr-FR")} FCFA`;

const STATUS_META = {
  pending: {
    label: "En attente",
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    next: "in_progress",
    nextLabel: "Démarrer",
  },
  in_progress: {
    label: "En cours",
    badge: "bg-blue-100 text-blue-800 border-blue-200",
    next: "ready",
    nextLabel: "Marquer prêt",
  },
  ready: {
    label: "Prêt",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
    next: "delivered",
    nextLabel: "Livrer / Retirer",
  },
  delivered: {
    label: "Livré",
    badge: "bg-slate-100 text-slate-700 border-slate-200",
    next: null,
    nextLabel: null,
  },
};

const CATEGORY_META = {
  pressing: {
    label: "Pressing",
    icon: Shirt,
    pill: "bg-orange-100 text-orange-800",
  },
  lavage: {
    label: "Lavage Auto",
    icon: Car,
    pill: "bg-emerald-100 text-emerald-800",
  },
  nettoyage: {
    label: "Canapés & Moquettes",
    icon: Sofa,
    pill: "bg-teal-100 text-teal-800",
  },
};

const DEFAULT_ORDERS = [
  {
    id: "CMD-1041",
    date: todayIso(),
    deliveryDate: todayIso(),
    customerName: "Awa Kouassi",
    customerPhone: "+225 07 00 11 22 33",
    customerAddress: "Quartier Commerce",
    status: "in_progress",
    discount: 0,
    notes: "Attention col chemise blanche",
    items: [
      {
        serviceId: "srv-1",
        name: "Chemise / Haut (Lavage & Repassage)",
        category: "pressing",
        unit: "pièce",
        price: 1500,
        qty: 4,
      },
      {
        serviceId: "srv-9",
        name: "Nettoyage Canapé / Fauteuil (Injection-Extraction)",
        category: "nettoyage",
        unit: "place",
        price: 5000,
        qty: 3,
      },
    ],
  },
  {
    id: "CMD-1042",
    date: todayIso(),
    deliveryDate: todayIso(),
    customerName: "Moussa Koné",
    customerPhone: "+225 05 44 55 66 77",
    customerAddress: "Résidentiel",
    status: "ready",
    discount: 1000,
    notes: "Appel avant livraison",
    items: [
      {
        serviceId: "srv-6",
        name: "Lavage complet SUV / 4x4 (Intérieur + Extérieur)",
        category: "lavage",
        unit: "véhicule",
        price: 7500,
        qty: 1,
      },
    ],
  },
];

function buildWhatsAppReceipt(businessName, businessPhone, order) {
  const subtotal = order.items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.qty),
    0
  );
  const discount = Number(order.discount || 0);
  const total = Math.max(0, subtotal - discount);

  const lines = order.items.map(
    (item) =>
      `- ${item.name} (${item.qty} ${item.unit} x ${formatFCFA(item.price)}) = ${formatFCFA(
        Number(item.price) * Number(item.qty)
      )}`
  );

  return [
    `*${businessName}*${businessPhone ? ` (${businessPhone})` : ""}`,
    `Reçu / Commande : *${order.id}*`,
    `Client : ${order.customerName} (${order.customerPhone || "N/A"})`,
    `Date : ${order.date} | Prévu : ${order.deliveryDate || order.date}`,
    "",
    "*Détail des prestations :*",
    ...lines,
    "",
    `Sous-total : ${formatFCFA(subtotal)}`,
    ...(discount > 0 ? [`Remise : -${formatFCFA(discount)}`] : []),
    `*Total à payer : ${formatFCFA(total)}*`,
    ...(order.notes ? [`Note : ${order.notes}`] : []),
    "",
    "Merci pour votre confiance !",
  ].join("\n");
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [businessName, setBusinessName] = useState(
    "DISTINCTION STANDARD SERVICE"
  );
  const [businessPhone, setBusinessPhone] = useState("+225 07 00 00 00 00");

  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [customers, setCustomers] = useState(DEFAULT_CUSTOMERS);
  const [orders, setOrders] = useState(DEFAULT_ORDERS);

  const [hydrated, setHydrated] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [posCategory, setPosCategory] = useState("all");

  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState(todayIso());
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState("");
  const [cart, setCart] = useState([]);
  const [lastCreatedOrder, setLastCreatedOrder] = useState(null);

  const [newSrvCategory, setNewSrvCategory] = useState("pressing");
  const [newSrvName, setNewSrvName] = useState("");
  const [newSrvUnit, setNewSrvUnit] = useState("pièce");
  const [newSrvPrice, setNewSrvPrice] = useState("");

  const [newCliName, setNewCliName] = useState("");
  const [newCliPhone, setNewCliPhone] = useState("");
  const [newCliAddress, setNewCliAddress] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.businessName) setBusinessName(parsed.businessName);
        if (parsed.businessPhone) setBusinessPhone(parsed.businessPhone);
        if (Array.isArray(parsed.services) && parsed.services.length > 0) {
          setServices(parsed.services);
        }
        if (Array.isArray(parsed.customers) && parsed.customers.length > 0) {
          setCustomers(parsed.customers);
        }
        if (Array.isArray(parsed.orders) && parsed.orders.length > 0) {
          setOrders(parsed.orders);
        }
      }
    } catch {
      // Ignorer les erreurs de lecture locale
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          businessName,
          businessPhone,
          services,
          customers,
          orders,
        })
      );
    } catch {
      // Ignorer les erreurs d'écriture locale
    }
  }, [hydrated, businessName, businessPhone, services, customers, orders]);

  const getOrderTotal = (order) => {
    const sub = order.items.reduce(
      (s, it) => s + Number(it.price) * Number(it.qty),
      0
    );
    return Math.max(0, sub - Number(order.discount || 0));
  };

  const analytics = useMemo(() => {
    const totalRevenue = orders.reduce((acc, o) => acc + getOrderTotal(o), 0);
    const activeOrders = orders.filter((o) => o.status !== "delivered").length;
    const byCategory = { pressing: 0, lavage: 0, nettoyage: 0 };

    orders.forEach((order) => {
      const sub = order.items.reduce(
        (s, it) => s + Number(it.price) * Number(it.qty),
        0
      );
      const ratio = sub > 0 ? getOrderTotal(order) / sub : 0;
      order.items.forEach((item) => {
        if (byCategory[item.category] !== undefined) {
          byCategory[item.category] +=
            Number(item.price) * Number(item.qty) * ratio;
        }
      });
    });

    return {
      totalRevenue,
      activeOrders,
      customerCount: customers.length,
      byCategory,
    };
  }, [orders, customers]);

  const handleSelectCustomer = (id) => {
    setSelectedCustomerId(id);
    const found = customers.find((c) => c.id === id);
    if (found) {
      setCustomerName(found.name);
      setCustomerPhone(found.phone);
      setCustomerAddress(found.address || "");
    }
  };

  const addToCart = (service) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.serviceId === service.id);
      if (existing) {
        return prev.map((item) =>
          item.serviceId === service.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          serviceId: service.id,
          name: service.name,
          category: service.category,
          unit: service.unit,
          price: service.price,
          qty: 1,
        },
      ];
    });
  };

  const updateCartQty = (serviceId, qty) => {
    const parsedQty = Math.max(1, Number(qty) || 1);
    setCart((prev) =>
      prev.map((item) =>
        item.serviceId === serviceId ? { ...item, qty: parsedQty } : item
      )
    );
  };

  const removeFromCart = (serviceId) => {
    setCart((prev) => prev.filter((item) => item.serviceId !== serviceId));
  };

  const cartSubtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.qty),
    0
  );
  const cartTotal = Math.max(0, cartSubtotal - Number(discount || 0));

  const createOrder = (e) => {
    e.preventDefault();
    if (!customerName.trim() || cart.length === 0) return;

    const nextNum = 1041 + orders.length;
    const newOrder = {
      id: `CMD-${nextNum}`,
      date: todayIso(),
      deliveryDate: deliveryDate || todayIso(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: customerAddress.trim(),
      status: "pending",
      discount: Number(discount || 0),
      notes: notes.trim(),
      items: cart,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastCreatedOrder(newOrder);

    const earnedPoints = Math.max(10, Math.round(getOrderTotal(newOrder) / 500));
    setCustomers((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.name.toLowerCase() === customerName.trim().toLowerCase() ||
          (customerPhone.trim() && c.phone === customerPhone.trim())
      );
      if (idx >= 0) {
        return prev.map((c, i) =>
          i === idx
            ? {
                ...c,
                phone: customerPhone.trim() || c.phone,
                address: customerAddress.trim() || c.address,
                loyaltyPoints: Number(c.loyaltyPoints || 0) + earnedPoints,
              }
            : c
        );
      }
      return [
        {
          id: `cli-${Date.now()}`,
          name: customerName.trim(),
          phone: customerPhone.trim(),
          address: customerAddress.trim(),
          loyaltyPoints: earnedPoints,
        },
        ...prev,
      ];
    });

    setCart([]);
    setDiscount(0);
    setNotes("");
    setSelectedCustomerId("");
    setCustomerName("");
    setCustomerPhone("");
    setCustomerAddress("");
  };

  const advanceOrderStatus = (orderId) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const nextStatus = STATUS_META[order.status]?.next;
        return nextStatus ? { ...order, status: nextStatus } : order;
      })
    );
  };

  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  const copyWhatsApp = async (order) => {
    const text = buildWhatsAppReceipt(businessName, businessPhone, order);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(order.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newSrvName.trim() || Number(newSrvPrice) <= 0) return;
    setServices((prev) => [
      ...prev,
      {
        id: `srv-${Date.now()}`,
        category: newSrvCategory,
        name: newSrvName.trim(),
        unit: newSrvUnit.trim() || "pièce",
        price: Number(newSrvPrice),
        active: true,
      },
    ]);
    setNewSrvName("");
    setNewSrvPrice("");
  };

  const toggleServiceActive = (serviceId) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, active: !s.active } : s))
    );
  };

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!newCliName.trim()) return;
    setCustomers((prev) => [
      {
        id: `cli-${Date.now()}`,
        name: newCliName.trim(),
        phone: newCliPhone.trim(),
        address: newCliAddress.trim(),
        loyaltyPoints: 0,
      },
      ...prev,
    ]);
    setNewCliName("");
    setNewCliPhone("");
    setNewCliAddress("");
  };

  const exportOrdersCsv = () => {
    const header = [
      "Numero",
      "Date",
      "Client",
      "Telephone",
      "Statut",
      "Total_FCFA",
    ].join(";");
    const rows = orders.map((o) =>
      [
        o.id,
        o.date,
        `"${o.customerName}"`,
        `"${o.customerPhone}"`,
        STATUS_META[o.status]?.label || o.status,
        getOrderTotal(o),
      ].join(";")
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `commandes-${todayIso()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      order.id.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      (order.customerPhone || "").toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const visiblePosServices = services.filter(
    (s) => s.active && (posCategory === "all" || s.category === posCategory)
  );

  const navItems = [
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { id: "pos", label: "Caisse / Commande", icon: ShoppingBag },
    { id: "orders", label: "Commandes", icon: ClipboardList },
    { id: "customers", label: "Clients", icon: Users },
    { id: "services", label: "Catalogue", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white font-bold">
                DS
              </span>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
                {businessName}
              </h1>
            </div>
            <p className="text-xs text-slate-500">
              Pressing • Lavage Auto • Nettoyage Canapés & Moquettes
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab("pos")}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-700"
          >
            <Plus className="h-4 w-4" />
            Nouvelle commande
          </button>
        </div>

        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-700 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-sm font-medium">Chiffre d'affaires</span>
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {formatFCFA(analytics.totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Sur {orders.length} commande(s) enregistrée(s)
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-sm font-medium">Commandes actives</span>
                  <Clock className="h-5 w-5 text-orange-600" />
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {analytics.activeOrders}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  En attente, en cours ou prêtes au retrait
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-sm font-medium">Clients actifs</span>
                  <Users className="h-5 w-5 text-emerald-700" />
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {analytics.customerCount}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Avec suivi des points de fidélité
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Répartition par pôle de service
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {Object.entries(CATEGORY_META).map(([key, meta]) => {
                  const Icon = meta.icon;
                  const amount = analytics.byCategory[key] || 0;
                  const pct =
                    analytics.totalRevenue > 0
                      ? Math.round((amount / analytics.totalRevenue) * 100)
                      : 0;
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.pill}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {meta.label}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {pct}%
                        </span>
                      </div>
                      <p className="mt-3 text-lg font-bold text-slate-900">
                        {formatFCFA(amount)}
                      </p>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-emerald-600"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  Commandes récentes
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("orders")}
                  className="text-xs font-semibold text-emerald-700 hover:underline"
                >
                  Voir tout
                </button>
              </div>
              <div className="mt-4 divide-y divide-slate-100">
                {orders.slice(0, 5).map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {order.id} • {order.customerName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {order.items.length} prestation(s) • Prévu le{" "}
                        {order.deliveryDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                          STATUS_META[order.status]?.badge
                        }`}
                      >
                        {STATUS_META[order.status]?.label}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {formatFCFA(getOrderTotal(order))}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "pos" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setPosCategory("all")}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                      posCategory === "all"
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    Tous les services
                  </button>
                  {Object.entries(CATEGORY_META).map(([key, meta]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPosCategory(key)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                        posCategory === key
                          ? "bg-emerald-700 text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {meta.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {visiblePosServices.map((srv) => {
                    const cat = CATEGORY_META[srv.category];
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => addToCart(srv)}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 p-3.5 text-left transition hover:border-orange-400 hover:bg-orange-50/40"
                      >
                        <div>
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              cat?.pill || "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {cat?.label || srv.category}
                          </span>
                          <p className="mt-2 text-sm font-semibold text-slate-900">
                            {srv.name}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-xs text-slate-500">
                            Par {srv.unit}
                          </span>
                          <span className="text-sm font-bold text-orange-700">
                            {formatFCFA(srv.price)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <form
                onSubmit={createOrder}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h2 className="text-base font-bold text-slate-900">
                  Nouveau ticket de commande
                </h2>

                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Client existant (optionnel)
                  </label>
                  <select
                    value={selectedCustomerId}
                    onChange={(e) => handleSelectCustomer(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="">-- Nouveau client --</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.phone})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Nom du client *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Kouadio Jean"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Téléphone / WhatsApp
                    </label>
                    <input
                      type="text"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+225 07..."
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Quartier / Adresse
                    </label>
                    <input
                      type="text"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="Ex. Dioulabougou"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Retrait / Intervention prévu
                    </label>
                    <input
                      type="date"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2 rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold text-slate-700">
                    Prestations sélectionnées ({cart.length})
                  </p>
                  {cart.length === 0 ? (
                    <p className="py-4 text-center text-xs text-slate-400">
                      Cliquez sur un service à gauche pour l'ajouter au ticket.
                    </p>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.serviceId}
                        className="flex items-center justify-between gap-2 rounded-lg bg-white p-2.5 text-xs shadow-2xs"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-slate-800">
                            {item.name}
                          </p>
                          <p className="text-slate-500">
                            {formatFCFA(item.price)} / {item.unit}
                          </p>
                        </div>
                        <input
                          type="number"
                          min="1"
                          value={item.qty}
                          onChange={(e) =>
                            updateCartQty(item.serviceId, e.target.value)
                          }
                          className="w-16 rounded-lg border border-slate-300 px-2 py-1 text-center font-semibold"
                        />
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.serviceId)}
                          className="rounded-lg p-1 text-rose-600 hover:bg-rose-50"
                          title="Retirer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Remise (FCFA)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={discount}
                      onChange={(e) => setDiscount(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Observation / Note
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex. Tache col, 3 places..."
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1 border-t border-slate-200 pt-3 text-sm">
                  <div className="flex justify-between text-slate-500">
                    <span>Sous-total</span>
                    <span>{formatFCFA(cartSubtotal)}</span>
                  </div>
                  {Number(discount) > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Remise</span>
                      <span>-{formatFCFA(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-slate-900">
                    <span>Total à payer</span>
                    <span>{formatFCFA(cartTotal)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!customerName.trim() || cart.length === 0}
                  className="w-full rounded-xl bg-emerald-700 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Valider la commande
                </button>
              </form>

              {lastCreatedOrder && (
                <div className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                      <Sparkles className="h-4 w-4" />
                      Reçu prêt pour WhatsApp ({lastCreatedOrder.id})
                    </span>
                    <button
                      type="button"
                      onClick={() => copyWhatsApp(lastCreatedOrder)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      {copiedId === lastCreatedOrder.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copié
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copier le reçu WhatsApp
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap rounded-xl bg-white p-3 text-xs text-slate-700 border border-emerald-100">
                    {buildWhatsAppReceipt(
                      businessName,
                      businessPhone,
                      lastCreatedOrder
                    )}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="relative min-w-[220px] flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher par numéro, client ou téléphone..."
                  className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setStatusFilter("all")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                    statusFilter === "all"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  Toutes
                </button>
                {Object.entries(STATUS_META).map(([key, meta]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setStatusFilter(key)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                      statusFilter === key
                        ? "bg-emerald-700 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {meta.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={exportOrdersCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredOrders.map((order) => {
                const st = STATUS_META[order.status];
                return (
                  <div
                    key={order.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-orange-700">
                            {order.id}
                          </span>
                          <h3 className="text-base font-bold text-slate-900">
                            {order.customerName}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {order.customerPhone || "Sans numéro"} • Prévu le{" "}
                            {order.deliveryDate}
                          </p>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${st?.badge}`}
                        >
                          {st?.label}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-700">
                        {order.items.map((it, idx) => (
                          <li key={idx} className="flex justify-between">
                            <span>
                              {it.qty} {it.unit} — {it.name}
                            </span>
                            <span className="font-semibold">
                              {formatFCFA(Number(it.price) * Number(it.qty))}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <span className="text-sm font-bold text-slate-900">
                        Total : {formatFCFA(getOrderTotal(order))}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => copyWhatsApp(order)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          {copiedId === order.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              Copié
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Reçu
                            </>
                          )}
                        </button>

                        {st?.next && (
                          <button
                            type="button"
                            onClick={() => advanceOrderStatus(order.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                          >
                            <PackageCheck className="h-3.5 w-3.5" />
                            {st.nextLabel}
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => deleteOrder(order.id)}
                          className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                          title="Supprimer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "customers" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddCustomer}
              className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4 h-fit"
            >
              <h2 className="text-base font-bold text-slate-900">
                Ajouter un client
              </h2>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Nom complet *
                </label>
                <input
                  type="text"
                  required
                  value={newCliName}
                  onChange={(e) => setNewCliName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Téléphone / WhatsApp
                </label>
                <input
                  type="text"
                  value={newCliPhone}
                  onChange={(e) => setNewCliPhone(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Quartier / Adresse
                </label>
                <input
                  type="text"
                  value={newCliAddress}
                  onChange={(e) => setNewCliAddress(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-orange-600 py-2 text-sm font-semibold text-white hover:bg-orange-700"
              >
                Enregistrer le client
              </button>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {customers.map((cli) => (
                <div
                  key={cli.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {cli.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                      <Phone className="h-3.5 w-3.5" />
                      {cli.phone || "Non renseigné"}
                      {cli.address ? ` • ${cli.address}` : ""}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {cli.loyaltyPoints || 0} pts fidélité
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "services" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <form
                onSubmit={handleAddService}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h2 className="text-base font-bold text-slate-900">
                  Nouvelle prestation
                </h2>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Catégorie
                  </label>
                  <select
                    value={newSrvCategory}
                    onChange={(e) => setNewSrvCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="pressing">Pressing</option>
                    <option value="lavage">Lavage Auto</option>
                    <option value="nettoyage">Canapés & Moquettes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Désignation *
                  </label>
                  <input
                    type="text"
                    required
                    value={newSrvName}
                    onChange={(e) => setNewSrvName(e.target.value)}
                    placeholder="Ex. Lavage complet Pick-up"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Unité
                    </label>
                    <input
                      type="text"
                      value={newSrvUnit}
                      onChange={(e) => setNewSrvUnit(e.target.value)}
                      placeholder="pièce, m², place"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600">
                      Tarif (FCFA) *
                    </label>
                    <input
                      type="number"
                      min="100"
                      step="100"
                      required
                      value={newSrvPrice}
                      onChange={(e) => setNewSrvPrice(e.target.value)}
                      placeholder="5000"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-700 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Ajouter au catalogue
                </button>
              </form>

              <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-base font-bold text-slate-900">
                  Informations de l'entreprise
                </h2>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Nom commercial
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">
                    Téléphone de contact
                  </label>
                  <input
                    type="text"
                    value={businessPhone}
                    onChange={(e) => setBusinessPhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
              <h2 className="text-base font-bold text-slate-900">
                Services disponibles ({services.length})
              </h2>
              <div className="divide-y divide-slate-100">
                {services.map((srv) => (
                  <div
                    key={srv.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {srv.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {CATEGORY_META[srv.category]?.label} •{" "}
                        {formatFCFA(srv.price)} / {srv.unit}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleServiceActive(srv.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        srv.active
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {srv.active ? "Actif" : "Masqué"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
    }
