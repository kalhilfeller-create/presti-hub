import React, { useState } from "react";
import {
  Plus,
  LayoutGrid,
  ShoppingBag,
  ClipboardList,
  Users,
  Settings,
  TrendingUp,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const INITIAL_ORDERS = [
  {
    id: "CMD-001",
    client: "Kouassi Konan",
    service: "Pressing",
    detail: "2 costumes + 3 chemises",
    montant: 15000,
    statut: "En cours",
  },
  {
    id: "CMD-002",
    client: "Awa Touré",
    service: "Lavage Auto",
    detail: "Lavage complet SUV intérieur & extérieur",
    montant: 12500,
    statut: "Prête au retrait",
  },
];

const INITIAL_CLIENTS = [
  { id: 1, nom: "Kouassi Konan", zone: "Dioulabougou", commandes: 4 },
  { id: 2, nom: "Awa Touré", zone: "Centre-ville", commandes: 2 },
  { id: 3, nom: "Moussa Bamba", zone: "Garage", commandes: 1 },
];

const CATALOGUE_SERVICES = [
  {
    id: "pressing",
    titre: "Pressing & Repassage",
    desc: "Costumes, robes, chemises, draps — soin délicat et finition impeccable.",
    tarif: "À partir de 1 500 FCFA",
    badge: "Orange",
  },
  {
    id: "lavage-auto",
    titre: "Lavage Auto",
    desc: "Nettoyage extérieur, aspiration, tableau de bord et brillance carrosserie.",
    tarif: "À partir de 3 000 FCFA",
    badge: "Vert",
  },
  {
    id: "canapes-moquettes",
    titre: "Canapés, Moquettes & Bâtiments",
    desc: "Détachage en profondeur, assainissement tissus, tapis et vitres.",
    tarif: "Sur devis / selon surface",
    badge: "Mixte",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [clients] = useState(INITIAL_CLIENTS);

  const [clientNom, setClientNom] = useState("");
  const [serviceChoisi, setServiceChoisi] = useState("Pressing");
  const [detailPrestation, setDetailPrestation] = useState("");
  const [montantInput, setMontantInput] = useState("5000");
  const [messageSucces, setMessageSucces] = useState("");

  const chiffreAffaires = orders.reduce((acc, item) => acc + Number(item.montant || 0), 0);
  const commandesActives = orders.filter((item) => item.statut !== "Livré").length;

  const handleCreerCommande = (e) => {
    e.preventDefault();
    const montantNum = Math.max(0, Number(montantInput) || 0);
    const nomFinal = clientNom.trim() || `Client #${orders.length + 1}`;
    const detailFinal = detailPrestation.trim() || `Prestation ${serviceChoisi}`;

    const nouvelle = {
      id: `CMD-00${orders.length + 1}`,
      client: nomFinal,
      service: serviceChoisi,
      detail: detailFinal,
      montant: montantNum,
      statut: "En cours",
    };

    setOrders((prev) => [nouvelle, ...prev]);
    setClientNom("");
    setDetailPrestation("");
    setMontantInput("5000");
    setActiveTab("commandes");
    setMessageSucces(`Commande ${nouvelle.id} ajoutée pour ${nouvelle.client}.`);
    setTimeout(() => setMessageSucces(""), 3500);
  };

  const navItems = [
    { id: "dashboard", label: "Tableau de bord", shortLabel: "Accueil", icon: LayoutGrid },
    { id: "caisse", label: "Caisse / Commande", shortLabel: "Caisse", icon: ShoppingBag },
    { id: "commandes", label: "Commandes", shortLabel: "Commandes", icon: ClipboardList },
    { id: "clients", label: "Clients", shortLabel: "Clients", icon: Users },
    { id: "catalogue", label: "Catalogue", shortLabel: "Catalogue", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6f5] text-gray-900 pb-24 sm:pb-12">
      {/* En-tête de marque */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b-4 border-dssOrange shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-dssOrange via-orange-500 to-dssGreen text-white font-extrabold flex items-center justify-center text-lg shadow-sm shrink-0">
              DS
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-extrabold tracking-tight text-gray-900 truncate">
                DISTINCTION STANDARD SERVICE
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-dssGreen truncate">
                Pressing • Lavage Auto • Nettoyage Canapés &amp; Moquettes
              </p>
            </div>
          </div>

          <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-green-50 text-dssGreen border border-green-200 shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            Espace Pro
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-5 space-y-5">
        {messageSucces && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-green-50 border border-green-200 text-green-900 text-sm font-semibold shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-dssGreen shrink-0" />
            <span>{messageSucces}</span>
          </div>
        )}

        {/* Action principale + navigation desktop/tablette */}
        <section className="space-y-3">
          <button
            type="button"
            onClick={() => setActiveTab("caisse")}
            className="w-full py-3.5 px-5 rounded-2xl bg-dssOrange hover:bg-orange-700 active:scale-[0.99] text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-md shadow-orange-600/15 transition"
          >
            <Plus className="w-5 h-5 shrink-0" />
            <span>Nouvelle commande</span>
          </button>

          <nav className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              const isLastOdd = item.id === "catalogue";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 border transition ${
                    isLastOdd ? "col-span-2 sm:col-span-1" : ""
                  } ${
                    isSelected
                      ? "bg-dssGreen border-dssGreen text-white shadow-sm"
                      : "bg-white hover:bg-orange-50/70 border-gray-200 text-gray-700"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? "text-white" : "text-dssOrange"
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </section>

        {/* Cartes indicateurs */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/90 shadow-sm">
            <div className="flex items-center justify-between text-gray-600 text-sm font-semibold">
              <span>Chiffre d&apos;affaires</span>
              <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-dssGreen" />
              </div>
            </div>
            <p className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-gray-900 tabular-nums">
              {chiffreAffaires.toLocaleString("fr-FR")} FCFA
            </p>
            <p className="mt-1 text-xs sm:text-sm text-gray-500">
              Sur {orders.length} commande(s) enregistrée(s)
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/90 shadow-sm">
            <div className="flex items-center justify-between text-gray-600 text-sm font-semibold">
              <span>Commandes actives</span>
              <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center">
                <Clock className="w-4 h-4 text-dssOrange" />
              </div>
            </div>
            <p className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-gray-900 tabular-nums">
              {commandesActives}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-gray-500">
              En attente, en cours ou prêtes au retrait
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/90 shadow-sm">
            <div className="flex items-center justify-between text-gray-600 text-sm font-semibold">
              <span>Clients actifs</span>
              <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center">
                <Users className="w-4 h-4 text-dssGreen" />
              </div>
            </div>
            <p className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-gray-900 tabular-nums">
              {clients.length}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-gray-500">
              Base clients enregistrée
            </p>
          </div>
        </section>

        {/* Contenu selon l'onglet sélectionné */}
        {activeTab === "caisse" && (
          <form
            onSubmit={handleCreerCommande}
            className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-4"
          >
            <div className="border-b border-gray-100 pb-3">
              <h2 className="text-base font-extrabold text-dssOrange">
                Enregistrer une nouvelle commande
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                Remplissez les informations essentielles pour mettre à jour la caisse.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Nom du client
                </label>
                <input
                  type="text"
                  value={clientNom}
                  onChange={(e) => setClientNom(e.target.value)}
                  placeholder="Ex. Koné Ibrahim"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-dssOrange"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Pôle de service
                </label>
                <select
                  value={serviceChoisi}
                  onChange={(e) => setServiceChoisi(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:border-dssOrange"
                >
                  <option value="Pressing">Pressing</option>
                  <option value="Lavage Auto">Lavage Auto</option>
                  <option value="Nettoyage Canapés & Moquettes">
                    Nettoyage Canapés &amp; Moquettes
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Détail de la prestation
                </label>
                <input
                  type="text"
                  value={detailPrestation}
                  onChange={(e) => setDetailPrestation(e.target.value)}
                  placeholder="Ex. 1 costume + lavage berline"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-dssOrange"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Montant (FCFA)
                </label>
                <input
                  type="number"
                  min="0"
                  step="500"
                  value={montantInput}
                  onChange={(e) => setMontantInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm tabular-nums focus:outline-none focus:border-dssOrange"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-dssGreen hover:bg-green-800 text-white font-bold text-sm shadow-sm transition"
            >
              Valider la commande
            </button>
          </form>
        )}

        {activeTab === "clients" && (
          <section className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3">
            <h2 className="text-base font-extrabold text-dssGreen">
              Clients enregistrés
            </h2>
            <div className="divide-y divide-gray-100">
              {clients.map((c) => (
                <div key={c.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-gray-900">{c.nom}</p>
                    <p className="text-xs sm:text-sm text-gray-500">{c.zone}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-dssGreen border border-green-200">
                    {c.commandes} commande(s)
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "catalogue" && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {CATALOGUE_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-50 text-dssOrange">
                    {srv.tarif}
                  </span>
                  <h3 className="font-extrabold text-gray-900 text-base">{srv.titre}</h3>
                  <p className="text-sm text-gray-600">{srv.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setServiceChoisi(
                      srv.id === "pressing"
                        ? "Pressing"
                        : srv.id === "lavage-auto"
                        ? "Lavage Auto"
                        : "Nettoyage Canapés & Moquettes"
                    );
                    setActiveTab("caisse");
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-dssGreen hover:bg-green-800 text-white text-xs font-bold transition"
                >
                  Choisir ce service
                </button>
              </div>
            ))}
          </section>
        )}

        {(activeTab === "dashboard" || activeTab === "commandes") && (
          <section className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-gray-900">
                  Dernières commandes
                </h2>
                <p className="text-xs sm:text-sm text-gray-500">
                  Suivi clair de vos dossiers en cours
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-50 text-dssOrange border border-orange-200">
                {orders.length} au total
              </span>
            </div>

            <div className="space-y-2.5">
              {orders.map((cmd) => (
                <div
                  key={cmd.id}
                  className="p-3.5 rounded-xl border border-gray-200/80 bg-gray-50/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-extrabold text-dssOrange">
                        {cmd.id}
                      </span>
                      <span className="font-bold text-gray-900">{cmd.client}</span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-green-100 text-dssGreen">
                        {cmd.service}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-0.5">{cmd.detail}</p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1">
                    <span className="font-extrabold text-gray-900 tabular-nums">
                      {Number(cmd.montant).toLocaleString("fr-FR")} FCFA
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      {cmd.statut}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Barre de navigation rapide en bas sur téléphone */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-20 bg-white border-t border-gray-200 px-1 py-1.5 flex items-center justify-around shadow-lg">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isSelected = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl text-[11px] font-semibold transition ${
                isSelected ? "text-dssGreen bg-green-50" : "text-gray-500"
              }`}
            >
              <Icon
                className={`w-4 h-4 mb-0.5 ${
                  isSelected ? "text-dssGreen" : "text-gray-500"
                }`}
              />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
                }
