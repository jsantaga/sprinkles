import React, { useEffect, useState, useMemo } from "react";
import { supabase } from './lib/supabaseClient'
import sprinklesLogo from './assets/sara_logo.svg'
import loginBG from './assets/login_bg.png'
import pointsCardBG from './assets/pointscard_bg.png'
import favicon from './assets/favicon.png'



/* ============================================================
   SARA'S ARTISAN GELATO — "SPRINKLES" (PROTOTYPE v2)
   Real roster (42), worked-hours-only earning, $0.07 peg.
   Brand: navy #31394C · lavender #B19CCB · lilac #F0EAF4 · yellow #FFD800
   ============================================================ */

const C = {
  navy: "#31394C", navyDeep: "#272E3E",
  lav: "#B19CCB", lavDeep: "#8E76AE",
  lilac: "#F0EAF4", lilacBorder: "#E3D9EC",
  yellow: "#FFD800", white: "#FFFFFF",
  ink: "#31394C", sub: "#6B7185",
};

/* ---- Real roster, seeded from your two reports.
   balance = worked hours (this pay period) + 100 per year of service.
   Worked hours matched by name from the Scheduled-vs-Worked report;
   scheduled hours ignored per your instruction. ---- */
/*const SEED = [
  {
    "id": "e0",
    "name": "Jonathan Santaga",
    "role": "Administrator",
    "site": "Green Bay",
    "hire": "01/01/2021",
    "dob": "12/30/1998",
    "worked": 0.0,
    "balance": 0,
    "earns": false
  },
  {
    "id": "e1",
    "name": "Nathan Ihlenfeldt",
    "role": "Administrator",
    "site": "Green Bay",
    "hire": "04/22/2024",
    "dob": "08/11/1998",
    "worked": 0.0,
    "balance": 0,
    "earns": false
  },
  {
    "id": "e2",
    "name": "Sara Kwaterski",
    "role": "Administrator",
    "site": "Green Bay",
    "hire": "05/29/2023",
    "dob": "03/14/1996",
    "worked": 0.0,
    "balance": 0,
    "earns": false
  },
  {
    "id": "e3",
    "name": "Alexandria Lemus",
    "role": "Store Director",
    "site": "Green Bay",
    "hire": "07/31/2024",
    "dob": "07/07/1998",
    "worked": 80,
    "balance": 180,
    "earns": true
  },
  {
    "id": "e4",
    "name": "Casey Wiesner",
    "role": "Store Manager",
    "site": "Green Bay",
    "hire": "05/27/2025",
    "dob": "01/19/2000",
    "worked": 61.32,
    "balance": 161,
    "earns": true
  },
  {
    "id": "e5",
    "name": "Kiley Eschenbach",
    "role": "Store Manager",
    "site": "Green Bay",
    "hire": "05/01/2026",
    "dob": "05/30/2005",
    "worked": 77.42,
    "balance": 77,
    "earns": true
  },
  {
    "id": "e6",
    "name": "Morgan Mulroy",
    "role": "Store Manager",
    "site": "Green Bay",
    "hire": "10/27/2025",
    "dob": "01/17/2002",
    "worked": 72.4,
    "balance": 72,
    "earns": true
  },
  {
    "id": "e7",
    "name": "Anna Dorner",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "08/29/2025",
    "dob": "06/21/2008",
    "worked": 4.77,
    "balance": 5,
    "earns": true,
    "alias": "Anna Teale"
  },
  {
    "id": "e8",
    "name": "Ashley Sierra",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "05/03/2024",
    "dob": "09/04/2006",
    "worked": 35.87,
    "balance": 236,
    "earns": true
  },
  {
    "id": "e9",
    "name": "Cecilia Jandric",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "07/25/2025",
    "dob": "01/29/2008",
    "worked": 9.52,
    "balance": 10,
    "earns": true
  },
  {
    "id": "e10",
    "name": "Chad Brubaker",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "04/06/2026",
    "dob": "03/10/1992",
    "worked": 62.92,
    "balance": 63,
    "earns": true
  },
  {
    "id": "e11",
    "name": "Charlotte Purnell",
    "role": "Gelato Crew",
    "site": "Fish Creek",
    "hire": "05/08/2025",
    "dob": "06/01/2006",
    "worked": 0.0,
    "balance": 100,
    "earns": true
  },
  {
    "id": "e12",
    "name": "Claire Johnson",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "07/30/2025",
    "dob": "11/20/2009",
    "worked": 25.97,
    "balance": 26,
    "earns": true
  },
  {
    "id": "e13",
    "name": "Claire Popke",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "06/02/2023",
    "dob": "10/25/2005",
    "worked": 0.0,
    "balance": 300,
    "earns": true
  },
  {
    "id": "e14",
    "name": "Corinne Wright",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "05/19/2025",
    "dob": "03/01/2010",
    "worked": 5.53,
    "balance": 106,
    "earns": true
  },
  {
    "id": "e15",
    "name": "Delaney Widmer",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "05/21/2026",
    "dob": "09/01/2010",
    "worked": 0.0,
    "balance": 0,
    "earns": true
  },
  {
    "id": "e16",
    "name": "Delani Erdman",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "03/03/2025",
    "dob": "05/07/2008",
    "worked": 4.72,
    "balance": 105,
    "earns": true
  },
  {
    "id": "e17",
    "name": "Drilona Ruci",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "07/28/2025",
    "dob": "12/23/2002",
    "worked": 0.0,
    "balance": 0,
    "earns": true
  },
  {
    "id": "e18",
    "name": "Elizabeth Bourassa",
    "role": "Gelato Crew",
    "site": "Fish Creek",
    "hire": "05/20/2026",
    "dob": "12/18/1997",
    "worked": 0.0,
    "balance": 0,
    "earns": true
  },
  {
    "id": "e19",
    "name": "Evan Stenson",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "08/18/2025",
    "dob": "06/06/2010",
    "worked": 26.93,
    "balance": 27,
    "earns": true
  },
  {
    "id": "e20",
    "name": "Evie Ruta",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "09/03/2025",
    "dob": "12/15/2010",
    "worked": 16.62,
    "balance": 17,
    "earns": true
  },
  {
    "id": "e21",
    "name": "Gracie Zingler",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "07/25/2025",
    "dob": "09/14/2009",
    "worked": 0.0,
    "balance": 0,
    "earns": true
  },
  {
    "id": "e22",
    "name": "Heidi Wustrack",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "05/03/2024",
    "dob": "10/29/2007",
    "worked": 28.8,
    "balance": 229,
    "earns": true
  },
  {
    "id": "e23",
    "name": "Ian Blom",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "04/23/2026",
    "dob": "02/14/2006",
    "worked": 74.93,
    "balance": 75,
    "earns": true
  },
  {
    "id": "e24",
    "name": "Jackson Pokel",
    "role": "Gelato Crew",
    "site": "Suamico",
    "hire": "05/18/2026",
    "dob": "02/05/2006",
    "worked": 51.1,
    "balance": 51,
    "earns": true
  },
  {
    "id": "e25",
    "name": "Josephine Kellogg",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "05/21/2026",
    "dob": "01/16/2011",
    "worked": 14.3,
    "balance": 14,
    "earns": true
  },
  {
    "id": "e26",
    "name": "Kaitlyn Hankermeyer",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "09/11/2023",
    "dob": "08/11/2007",
    "worked": 48.17,
    "balance": 248,
    "earns": true
  },
  {
    "id": "e27",
    "name": "Katherine Taft",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "02/03/2026",
    "dob": "07/06/1999",
    "worked": 24.42,
    "balance": 24,
    "earns": true
  },
  {
    "id": "e28",
    "name": "Kayla Tanis",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "06/02/2026",
    "dob": "01/11/2003",
    "worked": 0.0,
    "balance": 0,
    "earns": true
  },
  {
    "id": "e29",
    "name": "Lauren Johnson",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "05/06/2026",
    "dob": "03/01/2007",
    "worked": 38.02,
    "balance": 38,
    "earns": true
  },
  {
    "id": "e30",
    "name": "Lauren Seeling",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "03/03/2025",
    "dob": "10/20/2008",
    "worked": 20.88,
    "balance": 121,
    "earns": true
  },
  {
    "id": "e31",
    "name": "Lia Richgels",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "05/20/2026",
    "dob": "05/23/2006",
    "worked": 53.98,
    "balance": 54,
    "earns": true
  },
  {
    "id": "e32",
    "name": "Lillie Wegner",
    "role": "Gelato Crew",
    "site": "Suamico",
    "hire": "07/31/2023",
    "dob": "03/21/2004",
    "worked": 73.0,
    "balance": 273,
    "earns": true
  },
  {
    "id": "e33",
    "name": "Lindsay Ritchie",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "08/17/2022",
    "dob": "09/25/2005",
    "worked": 14.43,
    "balance": 314,
    "earns": true
  },
  {
    "id": "e34",
    "name": "Madeline Benz",
    "role": "Gelato Crew",
    "site": "Suamico",
    "hire": "02/09/2022",
    "dob": "03/03/2004",
    "worked": 45.17,
    "balance": 445,
    "earns": true
  },
  {
    "id": "e35",
    "name": "Madelyn Libal",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "01/13/2025",
    "dob": "12/23/2001",
    "worked": 18.05,
    "balance": 118,
    "earns": true,
    "alias": "Maddie Baker"
  },
  {
    "id": "e36",
    "name": "Madelynn Muelemans",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "03/11/2026",
    "dob": "12/17/2007",
    "worked": 68.17,
    "balance": 68,
    "earns": true
  },
  {
    "id": "e37",
    "name": "Maggie McDonough",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "03/10/2026",
    "dob": "01/17/2010",
    "worked": 32.8,
    "balance": 33,
    "earns": true
  },
  {
    "id": "e38",
    "name": "Mariah Brantley",
    "role": "Gelato Crew",
    "site": "Fish Creek",
    "hire": "05/20/2025",
    "dob": "05/02/2005",
    "worked": 57.68,
    "balance": 158,
    "earns": true
  },
  {
    "id": "e39",
    "name": "Maxwell Stascak",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "02/24/2025",
    "dob": "10/27/2007",
    "worked": 17.28,
    "balance": 117,
    "earns": true
  },
  {
    "id": "e40",
    "name": "Michael Schumacher",
    "role": "Gelato Crew",
    "site": "Suamico",
    "hire": "01/23/2024",
    "dob": "03/30/1999",
    "worked": 56.95,
    "balance": 257,
    "earns": true
  },
  {
    "id": "e41",
    "name": "Zoe Van Rite",
    "role": "Gelato Crew",
    "site": "Green Bay",
    "hire": "01/23/2026",
    "dob": "02/20/2011",
    "worked": 19.68,
    "balance": 20,
    "earns": true
  }
];*/

const RULES = [
  { id: "pickup", label: "Picked up a shift", amt: 3, note: "For covering a coworker's shift (added when scheduling data is imported)", tag: "AUTO" },
  { id: "birthday", label: "Birthday", amt: 100, note: "Posts on each employee's DOB", tag: "AUTO" },
  { id: "anniversary", label: "Work anniversary", amt: 100, note: "Per year of service, on the hire date", tag: "AUTO" },
];

// Add 'development' variable
const isDevelopment = import.meta.env.VITE_APP_ENV === "development" ? true : false;

const SPRINKLE_VALUE = 0.07;

// Annual "use it or lose it": all unredeemed balances reset on this date each year.
// One program-wide deadline (not 42 rolling anniversaries) is simpler and fairer.
const EXPIRY_MONTH = 0; // January (0-indexed)
const EXPIRY_DAY = 31;
const expiryDate = () => {
  const now = new Date();
  let y = now.getFullYear();
  const d = new Date(y, EXPIRY_MONTH, EXPIRY_DAY);
  if (now > d) y += 1;
  return new Date(y, EXPIRY_MONTH, EXPIRY_DAY);
};
const expiryLabel = () => expiryDate().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
const daysUntilExpiry = () => Math.ceil((expiryDate() - new Date()) / 86400000);


const ROLE_BUDGET = { Administrator: 200, "Store Director": 200, "Store Manager": 100, "Gelato Crew": 50 };
const ROLE_BUDGET_LABEL = {
  "Administrator": "Partners award up to 200 / month (highest tier)",
  "Store Director": "Store director awards up to 200 / month",
  "Store Manager": "Store managers award up to 100 / month",
  "Gelato Crew": "Crew give 50 recognition sprinkles / month",
};
// Partners distribute sprinkles but never earn them.
const EARNS = (e) => e.earns !== false;

/*const PRIZES = [
  { id: "p2", name: "Sara's sticker", cost: 40, tier: "Sweet", emoji: "✨" },
  { id: "p1", name: "Free pint of gelato", cost: 130, tier: "Sweet", emoji: "🍨", note: "≈ $9 value" },
  { id: "p5", name: "$15 gift card", cost: 215, tier: "Treat", emoji: "💳" },
  { id: "p6", name: "Leave 30 min early, paid", cost: 250, tier: "Treat", emoji: "🏃", approve: true },
  { id: "p3", name: "Sara's phone case", cost: 360, tier: "Treat", emoji: "📱" },
  { id: "p4", name: "Branded hat", cost: 360, tier: "Treat", emoji: "🧢", note: "≈ $25 value" },
  { id: "p7", name: "Half-day PTO", cost: 600, tier: "Scoop", emoji: "🌤️", approve: true },
  { id: "p8", name: "Sara's hoodie", cost: 700, tier: "Scoop", emoji: "👕" },
  { id: "p9", name: "Dinner for two", cost: 950, tier: "Sundae", emoji: "🍝" },
  { id: "p10", name: "Full PTO day", cost: 1150, tier: "Sundae", emoji: "☀️", approve: true },
];*/

const PEER_AMT = 15;

const money = (s) => `$${(s * SPRINKLE_VALUE).toFixed(2)}`;
const firstName = (n) => n.split(" ")[0];

// Build the opening ledger: each person's seeded balance becomes a real transaction,
// split into worked-hours + tenure where we know it, so the history is honest from day one.
const seedLedger = (people) => {
  const L = [];
  let n = 0;
  const push = (who, amt, reason, kind) => { if (amt) L.push({ id: "S" + (++n), who, amt, reason, kind, by: null, ts: Date.now() - n * 1000 }); };
  people.forEach((e) => {
    if (e.earns === false) return; // partners start (and stay) at 0
    const tenure = e.balance - Math.round(e.worked || 0); // remainder is anniversary sprinkles
    if (e.worked > 0) push(e.id, Math.round(e.worked), `Opening: worked hours ${e.worked.toFixed(1)}h`, "auto");
    if (tenure > 0) push(e.id, tenure, `Opening: tenure bonus`, "auto");
    if (e.worked <= 0 && tenure <= 0 && e.balance > 0) push(e.id, e.balance, "Opening balance", "auto");
  });
  // a couple of recognition entries for texture
  const by = (nm) => people.find((p) => p.name === nm);
  //const l = by("Lillie Wegner"), mo = by("Morgan Mulroy");
  //if (l) L.unshift({ id: "S0a", who: l.id, amt: 15, reason: 'Peer recognition from Michael: "saved the Suamico rush"', kind: "peer", by: null, ts: Date.now() });
  //if (mo) L.unshift({ id: "S0b", who: mo.id, amt: 30, reason: "Store Manager award: covered two closing shifts", kind: "manager", by: null, ts: Date.now() });
  return L;
};

const seedRedemptions = (people) => {
  const by = (nm) => people.find((p) => p.name === nm);
  const k = by("Kaitlyn Hankermeyer"), a = by("Ashley Sierra");
  const out = [];
  //if (k) out.push({ id: "R1", who: k.id, whoName: k.name, prize: "$15 gift card", cost: 215, needsApproval: false, status: "pending", ts: Date.now() - 3600000, handledBy: null });
  //if (a) out.push({ id: "R2", who: a.id, whoName: a.name, prize: "Half-day PTO", cost: 600, needsApproval: true, status: "pending", ts: Date.now() - 7200000, handledBy: null });
  return out;
};

const toRedemption = (row) => ({
  id: row.redemption_id,
  who: row.employee_id,
  whoName: row.employee_name,
  prize: row.prize_name,
  cost: row.cost,
  needsApproval: row.needs_approval,
  status: row.status,
  fulfillmentNote: row.fulfillment_note,
  handledBy: row.handled_by_name,
  ts: new Date(row.created_at).getTime(),
  handledAt: row.handled_at
    ? new Date(row.handled_at).getTime()
    : null,
});

/* ============================================================ */
/* Roles that can see the full team + economics and use the Manager tab. */
const CAN_MANAGE = (e) => ["Administrator", "Store Director", "Store Manager"].includes(e.role);
const CAN_ADMIN = (e) => ["Administrator", "Store Director"].includes(e.role); // admin console access

let _seq = 1000;
const nextId = (p) => `${p}${++_seq}`;

export default function App() {
  const [authId, setAuthId] = useState(null);
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [employeeLoading, setEmployeeLoading] = useState(false);
  const [employeeLoadError, setEmployeeLoadError] = useState(null);

  const authUserId = session?.user?.id ?? null;

  const [view, setView] = useState("employee");
  const [roster, setRoster] = useState([]); // populated from Supabase after Google sign-in
  // Append-only ledger. Balance = sum of entries for a person. Never edit a balance directly.
  const [ledger, setLedger] = useState([]);
  //const [redemptions, setRedemptions] = useState([]);
  const [redemptions, setRedemptions] = useState([]);
  const [redemptionsLoading, setRedemptionsLoading] = useState(false);

  const [prizes, setPrizes] = useState([]);
  const [prizesLoading, setPrizesLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [burst, setBurst] = useState(0);

  const fireToast = (m) => { setToast(m); setTimeout(() => setToast(null), 2800); };
  const sprinkleBurst = () => setBurst((b) => b + 1);

  // ---- derived balances from the ledger (source of truth) ----
  const balanceOf = (id) => ledger.reduce((s, e) => (e.employee_id === id ? s + e.amount : s), 0);
  const employees = roster.filter((e) => !e.inactive).map((e) => ({ ...e, balance: balanceOf(e.id) }));
  const allPeople = roster.map((e) => ({ ...e, balance: balanceOf(e.id) }));
  const me = employees.find((e) => e.id === authId);
  const manages = !!me && CAN_MANAGE(me);
  const admins = !!me && CAN_ADMIN(me);


  // ---- the single write path: post a ledger entry ----
  const post = ({ who, amt, reason, kind, by }) => {
    setLedger((prev) => [{ id: nextId("L"), who, amt, reason, kind, by: by || null, ts: Date.now() }, ...prev]);
  };

  // ---- redemption request → goes to queue, sprinkles held but not yet deducted ----
  const requestRedemption = async (prize) => {
    const { data: redemptionId, error } = await supabase.rpc(
      "request_redemption",
      {
        p_prize_id: prize.id,
      }
    )

    if (error) {
      return { error: error.message }
    }

    const needsApproval = prize.needs_approval === true;
    const status = needsApproval ? "pending" : "fulfilled";

    setRedemptions((previous) => [
      {
        id: redemptionId,
        who: me.id,
        whoName: me.name,
        prize: prize.name,
        cost: prize.cost,
        needsApproval: needsApproval,
        status: status,
        ts: Date.now(),
        handledBy: null,
      },
      ...previous,
    ]);

    // Auto-fulfilled rewards create a negative ledger row in Supabase.
    // Reload it so the displayed balance and activity update immediately.
    if (!needsApproval) {
      const { data: freshLedger, error: ledgerError } = await supabase
        .from("ledger")
        .select("id, employee_id, amount, reason, kind, created_by, created_at")
        .eq("employee_id", me.id)
        .order("created_at", { ascending: false });

      if (ledgerError) {
        console.error("Could not refresh ledger after redemption:", ledgerError.message);
      } else {
        setLedger(freshLedger ?? []);
      }
    }

    return { redemptionId  }
  }

  // ---- query the list of pending redemptions for managers + admins ----
  const loadRedemptions = async () => {
    setRedemptionsLoading(true)

    const { data, error } = await supabase.rpc(
      "get_manager_redemptions"
    )

    if (error) {
      console.error("Could not load redemptions:", error.message)
      setRedemptionsLoading(false)
      return
    }

    setRedemptions((data ?? []).map(toRedemption))
    setRedemptionsLoading(false)
  }
  /*const requestRedemption = (person, prize) => {
    setRedemptions((prev) => [{
      id: nextId("R"), who: person.id, whoName: person.name, prize: prize.name,
      cost: prize.cost, needsApproval: !!prize.approve, status: "pending", ts: Date.now(), handledBy: null,
    }, ...prev]);
    // Simulated production email to the fulfillment address.
    fireToast(`📧 Email sent to redemptions@sarasgelato.com — ${person.name} requested ${prize.name}`);
  };*/

  // ---- handle fulfilling of a redemption
  const fulfillRedemption = async (redemption, note = "") => {
    const { error } = await supabase.rpc("fulfill_redemption", {
      p_redemption_id: redemption.id,
      p_fulfillment_note: note,
    })

    if (error) return { error: error.message }

    await loadRedemptions()
    return { success: true }
  }
  /*const fulfillRedemption = (r, actorName) => {
    // Deduct on fulfillment (not on request) so a denied request costs nothing.
    post({ who: r.who, amt: -r.cost, reason: `Redeemed: ${r.prize}`, kind: "redeem", by: actorName });
    setRedemptions((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: "fulfilled", handledBy: actorName } : x)));
  };*/

  // ---- handle denying of a redemption
  const denyRedemption = async (redemption, note = "") => {
    const { error } = await supabase.rpc("deny_redemption", {
      p_redemption_id: redemption.id,
      p_denial_note: note,
    })

    if (error) return { error: error.message }

    await loadRedemptions()
    return { success: true }
  }
  /*const denyRedemption = (r, actorName) => {
    setRedemptions((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: "denied", handledBy: actorName } : x)));
  };*/

  // ---- manual admin ledger adjustments
  const postManualAdjustment = async ({
    employeeId,
    amount,
    reason,
  }) => {
    const { data, error } = await supabase.rpc(
      "post_manual_adjustment",
      {
        p_employee_id: employeeId,
        p_amount: Number(amount),
        p_reason: reason,
      }
    )

    if (error) return { error: error.message }

    const entry = data?.[0]

    if (entry) {
      setLedger((previous) => [
        {
          id: entry.ledger_id,
          who: entry.employee_id,
          amt: entry.amount,
          reason: entry.entry_reason,
          kind: entry.entry_kind,
          by: entry.actor_name,
          ts: new Date(entry.created_at).getTime(),
        },
        ...previous,
      ])
    }

    return { success: true }
  }

  // ---- roster admin ----
  const addPerson = async ({
    name,
    email,
    role,
    site,
    startingSprinkles,
  }) => {
    const { data, error } = await supabase.rpc("admin_add_employee", {
      p_name: name,
      p_email: email,
      p_role: role,
      p_site: site,
      p_starting_sprinkles: Number(startingSprinkles) || 0,
    })

    if (error) return { error: error.message }

    const employee = data?.[0]

    if (employee) {
      setRoster((previous) => [
        ...previous,
        {
          id: employee.employee_id,
          name: employee.employee_name,
          email: employee.employee_email,
          role: employee.employee_role,
          site: employee.employee_site,
          hire: employee.employee_hire_date,
          earns: employee.employee_earns,
          userId: employee.employee_user_id,
          inactive: false,
          worked: 0,
        },
      ])
    }

    return { success: true, employee }
  }
  //const addPerson = (p) => { setRoster((prev) => [...prev, p]); if (p.seed) post({ who: p.id, amt: p.seed, reason: "Starting balance (admin)", kind: "admin", by: p._by }); };
  
  const setInactive = (id, val, actorName) => {
    if (val) {
      // Forfeiture: zero out the balance with an auditable ledger entry. No payout.
      const bal = balanceOf(id);
      if (bal > 0) post({ who: id, amt: -bal, reason: "Forfeited — left the company (sprinkles don't carry over)", kind: "admin", by: actorName });
    }
    setRoster((prev) => prev.map((e) => (e.id === id ? { ...e, inactive: val } : e)));
  };
  const setRole = (id, role) => setRoster((prev) => prev.map((e) => (e.id === id ? { ...e, role } : e)));
  

  // Restore the browser's saved Supabase session and listen for Google sign-in/sign-out.
  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (active) {
        setSession(session);
        setAuthLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (active) {
          setSession(nextSession);
          setAuthLoading(false);
        }
      }
    );

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Query employee data and ledger
  useEffect(() => {
    if (!session) {
      setRoster([]);
      setLedger([]);
      setRedemptions([]);
      setAuthId(null);
      setEmployeeLoading(false);
      setPrizesLoading(false);
      return;
    }

    // Map database column names to the names this existing UI expects.
    const toEmployee = (row) => ({
      id: row.id,
      userId: row.user_id ?? null,
      email: row.email ?? "",
      name: row.name ?? "Unnamed employee",
      role: row.role ?? "Gelato Crew",
      site: row.site ?? "Green Bay",
      hire: row.hire_date ?? "",
      dob: row.dob ?? "",
      earns: row.earns ?? true,
      salaried: row.salaried ?? false,
      qbTimeId: row.qb_time_id ?? "",
      inactive: row.inactive ?? false,
      // These are currently stored only in the browser ledger, not employees.
      worked: 0,
      balance: 0,
    });

    /*const toRedemption = (row) => ({
      id: row.id,
      who: row.employee_id,
      prize: row.prize_name,
      cost: row.cost,
      needsApproval: row.needs_approval,
      status: row.status,
      ts: new Date(row.created_at).getTime(),
      handledBy: row.handled_by,
      fulfillmentNote: row.fulfillment_note,
    });*/

    async function loadEmployees() {
      setEmployeeLoading(true);
      setEmployeeLoadError(null);
      const { data, error } = await supabase
        .from('employees')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error(error.message)
        setEmployeeLoadError(error.message);
        setEmployeeLoading(false);
        return
      }

      const employeeArray = (data ?? []).map(toEmployee);
      setRoster(employeeArray);

      // Keep the prototype's local ledger behavior, but seed it from the
      // database roster rather than the hard-coded sample roster.
      //setLedger(seedLedger(employeeArray));
      setLedger([]);
      setRedemptions(seedRedemptions(employeeArray));

      // user_id is the durable auth.users link. Email matching is only a
      // bridge until existing employee records have assigned user_id values.
      const signedInEmployee = employeeArray.find((employee) =>
        employee.userId === authUserId ||
        (!employee.userId && employee.email.toLowerCase() === (session.user.email ?? "").toLowerCase())
      );
      setAuthId(signedInEmployee?.id ?? null);
      setEmployeeLoading(false);
    }

    loadEmployees()
  }, [authUserId]);

  // Query to employee ledger details
  useEffect(() => {
    if (!authId) {
      setLedger([])
      return
    }

    async function loadMyLedger() {
      const { data, error } = await supabase
        .from('ledger')
        .select('id, employee_id, amount, reason, kind, created_by, created_at')
        .eq('employee_id', authId)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Could not load ledger:', error.message)
        return
      }

      setLedger(data ?? [])
    }

    loadMyLedger()
  }, [authId]);

  // Query prize details from database
  useEffect(() => {
    if (!session) {
      setPrizes([])
      return
    }

    async function loadPrizes() {
      setPrizesLoading(true)

      const { data, error } = await supabase
        .from('prizes')
        .select('id, name, cost, tier, emoji, note, needs_approval')
        .eq('active', true)
        .order('cost', { ascending: true })

      if (error) {
        console.error('Could not load prizes:', error.message)
        setPrizesLoading(false)
        return
      }

      setPrizes(data ?? [])
      setPrizesLoading(false)
    }

    loadPrizes()
  }, [session]);

  // Load the redemptions queue whenever signed in manager changes
  useEffect(() => {
    if (!manages) {
      setRedemptions([])
      return
    }

    loadRedemptions()
  }, [authId, manages]);

  // Handle signin with google
  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) setEmployeeLoadError(error.message);
  };
  // Handle logout
  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setEmployeeLoadError(error.message);
    setAuthId(null);
    setView("employee");
  };

  // Handle writing of 'peer recognition' data
  const giveRecognition = async ({ recipientId, note }) => {
    const { data: remaining, error } = await supabase.rpc(
      'give_peer_recognition',
      {
        recipient_id: recipientId,
        recognition_note: note || null,
      }
    )

    if (error) {
      return { error: error.message }
    }

    return { remaining }
  }

  // Handle writing of 'manager recognition' data
  const giveManagerAward = async ({ recipientId, amount, reason }) => {
    const { data: remaining, error } = await supabase.rpc(
      'give_manager_award',
      {
        recipient_id: recipientId,
        award_amount: Number(amount),
        award_reason: reason,
      }
    )

    if (error) return { error: error.message }

    return { remaining }
  }

  if (authLoading) return <AuthScreen message="Checking your sign-in…" />;
  if (!session) return <GoogleLogin onSignIn={signInWithGoogle} error={employeeLoadError} />;
  if (employeeLoading) return <AuthScreen message="Loading your employee profile…" />;
  if (employeeLoadError) return <AuthScreen message={`Could not load your employee profile: ${employeeLoadError}`} onSignOut={logout} />;
  if (!me) return <AccessDenied email={session.user.email} onSignOut={logout} />;

  
  const pendingCount = redemptions.filter((r) => r.status === "pending").length;
  let safeView = view;
  if (!manages && view !== "employee") safeView = "employee";
  if (view === "admin" && !admins) safeView = "employee";

  const myFeed = ledger.filter((l) => l.employee_id === me.id);

  return (
    <div style={S.app}>
      <style>{CSS}</style>
      <div>isDevelopment: {String(isDevelopment)}</div>
      {isDevelopment && (
        <div style={{
          background: "#fff3cd",
          color: "#664d03",
          padding: "8px 14px",
          textAlign: "center",
          fontWeight: 700,
        }}>
          Development environment — test changes carefully {isDevelopment}
        </div>
      )}

      <Header {...{ view: safeView, setView, me, manages, admins, onLogout: logout, pendingCount }} />
      <div style={S.shell}>
        {safeView === "employee" && <EmployeeView {...{ me, employees, prizes, prizesLoading, post, giveRecognition, myFeed, requestRedemption, fireToast, sprinkleBurst }} />}
        {safeView === "manager" && manages && <ManagerView {...{ me, employees, post, giveManagerAward, fireToast, sprinkleBurst }} />}
        {safeView === "queue" && manages && <QueueView {...{ me, redemptions, redemptionsLoading, fulfillRedemption, denyRedemption, fireToast, loadRedemptions }} />}
        {safeView === "admin" && admins && <AdminView {...{ me, allPeople, ledger, postManualAdjustment, addPerson, setInactive, setRole, fireToast }} />}
      </div>
      {toast && <Toast msg={toast} />}
      {burst > 0 && <SprinkleBurst key={burst} />}
      <Footer />
    </div>
  );
}

/* ---------------- Google authentication ---------------- */
function GoogleLogin({ onSignIn, error }) {
  return (
    <div style={S.loginApp}>
      <style>{CSS}</style>
      <div style={S.loginWrap}>
        <div style={S.loginCard}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
            <img
              src={sprinklesLogo}
              alt="Sprinkles logo"
              width={140}
            />
          </div>
          <div style={S.loginBrand}>Sprinkles</div>
          <div style={S.loginSub}>TEAM REWARDS</div>
          <div style={S.loginNote}>Earn sprinkles for going above-and-beyond, cheer on your crew and trade sprinkles for treats and time off.</div>
          <button onClick={onSignIn} style={{ ...S.primaryBtn, marginTop: 18, width: "100%" }}>
            Sign in with Google
          </button>
          {error && <div style={{ ...S.loginNote, color: "#9B2C2C" }}>{error}</div>}
        </div>
      </div>
    </div>
  );
}

function AuthScreen({ message, onSignOut }) {
  return (
    <div style={S.app}>
      <style>{CSS}</style>
      <div style={S.loginWrap}>
        <div style={S.loginCard}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><Logo size={64} /></div>
          <div style={S.loginBrand}>Sprinkles</div>
          <div style={S.loginNote}>{message}</div>
          {onSignOut && <button onClick={onSignOut} style={{ ...S.logoutBtn, marginTop: 14 }}>Sign out</button>}
        </div>
      </div>
    </div>
  );
}

function AccessDenied({ email, onSignOut }) {
  return (
    <div style={S.app}>
      <style>{CSS}</style>
      <div style={S.loginWrap}>
        <div style={S.loginCard}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><Logo size={64} /></div>
          <div style={S.loginBrand}>Account not linked</div>
          <div style={S.loginNote}>
            {email} is signed in, but it is not yet linked to an employee record. Ask an administrator to assign this account.
          </div>
          <button onClick={onSignOut} style={{ ...S.logoutBtn, marginTop: 14 }}>Sign out</button>
        </div>
      </div>
    </div>
  );
}

function Header({ view, setView, me, manages, admins, onLogout, pendingCount }) {
  const tabs = [["employee", "My Sprinkles"]];
  if (manages) { tabs.push(["manager", "Manager"]); tabs.push(["queue", "Redemptions"]); }
  if (admins) tabs.push(["admin", "Admin"]);
  return (
    <header style={S.header}>
      <div style={S.brandRow}>
        <img
          src={sprinklesLogo}
          alt="Sara's Artisan Gelato logo"
          width={80}
        />
        <div>
          <div style={S.brandName}>Sprinkles</div>
          <div style={S.brandSub}>Team Rewards</div>
        </div>
      </div>
      <nav style={S.tabs}>
        {tabs.map(([k, label]) => (
          <button key={k} onClick={() => setView(k)} style={{ ...S.tab, ...(view === k ? S.tabActive : {}) }}>
            {label}
            {k === "queue" && pendingCount > 0 && <span style={S.badge}>{pendingCount}</span>}
          </button>
        ))}
      </nav>
      <div style={S.userBox}>
        <span style={S.userName}>{me.name}</span>
        <button onClick={onLogout} style={S.logoutBtn}>Sign out</button>
      </div>
    </header>
  );
}

function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Sara's">
      <circle cx="50" cy="50" r="47" fill={C.white} stroke={C.lav} strokeWidth="3" />
      <path d="M50 34c-3.2-6-12-5.4-12 1.8 0 5.2 7 9.4 12 13.2 5-3.8 12-8 12-13.2 0-7.2-8.8-7.8-12-1.8z" fill={C.lav} />
      <path d="M40 49 L60 49 L50 70 Z" fill="none" stroke={C.navy} strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="44" y1="55" x2="56" y2="55" stroke={C.navy} strokeWidth="1.6" />
      <line x1="46" y1="61" x2="54" y2="61" stroke={C.navy} strokeWidth="1.6" />
    </svg>
  );
}

/* ---------------- Employee ---------------- */
function EmployeeView({ me, employees, prizes, prizesLoading, post, giveRecognition, myFeed, requestRedemption, fireToast, sprinkleBurst }) {
  const peers = employees.filter((e) => e.id !== me.id && EARNS(e)); // can't recognize self or non-earning partners
  const [target, setTarget] = useState(peers[0]?.id || "");
  const [note, setNote] = useState("");
  const [peerLeft, setPeerLeft] = useState(ROLE_BUDGET[me.role] ?? 50);

  const redeem = async (p) => {
    // Alert user if they are a 'store admin' or 'admin'
    if (!EARNS(me)) { fireToast("Partners distribute sprinkles but don't redeem them"); return; }

    // Alert the user if they do not have the sprinkles available to redeem
    if (me.balance < p.cost) { fireToast(`${p.cost - me.balance} more sprinkles needed`); return; }

    //requestRedemption(me, p); // goes to the queue; sprinkles deducted on fulfillment, not now
    // Submit the redemption request
    const result = await requestRedemption(p);

    if (result?.error) {
      fireToast(`Could not submit redemption: ${result.error}`);
      return;
    }

    fireToast(`✅ Redemption request submitted for ${p.name}`);
  };
  const [sendingRecognition, setSendingRecognition] = useState(false)

  const sendPeer = async () => {
    if (!target) {
      fireToast("Choose a teammate first")
      return
    }

    setSendingRecognition(true)

    const result = await giveRecognition({
      recipientId: target,
      note,
    })

    setSendingRecognition(false)

    if (result.error) {
      fireToast(result.error)
      return
    }

    const recipientName = peers.find((person) => person.id === target)?.name

    setPeerLeft(result.remaining)
    setNote("")
    sprinkleBurst()
    fireToast(`Sent ${PEER_AMT} sprinkles to ${firstName(recipientName)}`)
  }
  /*const sendPeer = () => {
    if (peerLeft < PEER_AMT) { fireToast("You've used your recognition sprinkles this month"); return; }
    const tn = peers.find((p) => p.id === target)?.name;
    post({ who: target, amt: PEER_AMT, reason: `Peer recognition from ${firstName(me.name)}${note ? `: "${note}"` : ""}`, kind: "peer", by: me.name });
    setPeerLeft((l) => l - PEER_AMT); setNote(""); sprinkleBurst();
    fireToast(`Sent ${PEER_AMT} sprinkles to ${firstName(tn)}`);
  };*/

  return (
    <div className="grid-main">
      <div>
        <div style={S.heroCard}>
          <div style={S.heroLabel}>Your balance</div>
          <div style={S.heroBalance}><SprinkleIcon big /><span>{me.balance.toLocaleString()}</span></div>
          <div style={S.heroWorth}>{EARNS(me) ? `` : "(Admin/Store Director — distributes sprinkles, doesn't earn or redeem)"} {me.role} · Location: {me.site}</div>
          {EARNS(me) && me.balance > 0 && (
            <div style={S.expiryChip}>
              ⏳ Use them before {expiryLabel()} — unredeemed sprinkles expire ({daysUntilExpiry()} days left)
            </div>
          )}
        </div>

        {EARNS(me) ? (
          <>
            <div style={S.sectionLabel}>How you earn</div>
            <div style={S.earnGrid}>
              {RULES.map((r) => (
                <div key={r.id} style={S.earnChip} title={r.note}>
                  <span style={S.earnAmt}>+{r.amt}</span>
                  <span style={S.earnLabel}>{r.label}</span>
                </div>
              ))}
            </div>

            <div style={S.sectionLabel}>Redeem your sprinkles</div>
            <div style={S.prizeGrid}>
              {prizesLoading ? (
                <div>Loading rewards…</div>
              ) : prizes.length === 0 ? (
                <div>No rewards are currently available.</div>
              ) : (
                prizes.map((p) => {
                  const can = me.balance >= p.cost;
                  return (
                    <div key={p.id} style={{ ...S.prizeCard, opacity: can ? 1 : 0.62 }}>
                      <div style={S.prizeEmoji}>{p.emoji}</div>
                      <div style={S.prizeName}>{p.name}</div>
                      <div style={S.prizeMeta}>{p.note || ""}{p.approve ? (p.note ? " · needs approval" : "needs approval") : ""}</div>
                      <button onClick={() => redeem(p)} style={{ ...S.redeemBtn, ...(can ? {} : S.redeemBtnLocked) }}>
                        <SprinkleIcon /> {p.cost}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </>
        ) : (
          <div style={S.partnerCard}>
            <div style={S.partnerTitle}>You're a partner</div>
            <div style={S.partnerBody}>
              Partners power the program but don't earn or redeem sprinkles themselves. Head to the <b>Manager</b> tab to
              recognize your team — you award at the highest tier, up to <b>{ROLE_BUDGET[me.role]}</b> sprinkles a month.
            </div>
          </div>
        )}
      </div>

      <aside>
        <div style={S.sectionLabel}>Give recognition</div>
        <div style={S.peerCard}>
          <div style={S.peerMeta}>You have <b style={{ color: C.navy }}>{peerLeft}</b> recognition sprinkles left this month</div>
          <select value={target} onChange={(e) => setTarget(e.target.value)} style={S.select}>
            {peers.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note (optional)" style={S.input} maxLength={70} />
          <button
            onClick={sendPeer}
            disabled={sendingRecognition || !target}
            style={{
              ...S.primaryBtn,
              opacity: sendingRecognition || !target ? 0.55 : 1,
            }}
          >
            {sendingRecognition ? "Sending…" : `Give ${PEER_AMT} sprinkles`}
          </button>
        </div>

        <div style={{ ...S.sectionLabel, marginTop: 22 }}>Your recent activity</div>
        <div style={S.feedCard}>
          {myFeed.length === 0 && <div style={S.feedEmpty}>No activity yet this period. Every hour you work earns sprinkles.</div>}
          {myFeed.map((f) => <FeedRow key={f.id} f={{ text: f.reason, amt: f.amount, kind: f.kind }} />)}
        </div>
      </aside>
    </div>
  );
}

/* ---------------- Manager ---------------- */
function ManagerView({ me, employees, post, giveManagerAward, fireToast, sprinkleBurst }) {
  const mgr = me; // the logged-in manager is the one awarding — no impersonation
  const cap = ROLE_BUDGET[mgr.role] ?? 100;

  // Calculate remaining sprinkles budget
  //const [budget, setBudget] = useState(cap);
  const [budget, setBudget] = useState(null)
  const [budgetLoading, setBudgetLoading] = useState(true)

  // Calculate team budgets
  const [teamBalances, setTeamBalances] = useState([])
  const [teamBalancesLoading, setTeamBalancesLoading] = useState(true)

  // Targets: everyone except yourself, and excluding non-earning partners.
  const targets = teamBalances.filter((e) => e.id !== mgr.id && EARNS(e));
  const [target, setTarget] = useState(targets[0]?.id || "");
  const [amt, setAmt] = useState(20);
  const [reason, setReason] = useState("");
  const [sendingAward, setSendingAward] = useState(false);

  // Query manager budget
  useEffect(() => {
    let active = true

    async function loadBudget() {
      const { data, error } = await supabase.rpc("get_manager_budget")

      if (error) {
        console.error("Could not load manager budget:", error.message)
        if (active) setBudgetLoading(false)
        return
      }

      const result = data?.[0]

      if (active && result) {
        setBudget(result.remaining_sprinkles)
        setBudgetLoading(false)
      }
    }

    loadBudget()

    return () => {
      active = false
    }
  }, [me.id])

  // Query team budgets
  useEffect(() => {
    loadTeamBalances()
  }, [me.id])

  // Select first employee after budgets/employees load
  useEffect(() => {
    if (!target && targets.length > 0) {
      setTarget(targets[0].id)
    }
  }, [teamBalances])

  // Handle loading of team member balances
  const loadTeamBalances = async () => {
    setTeamBalancesLoading(true)

    const { data, error } = await supabase.rpc(
      "get_manager_team_balances"
    )

    if (error) {
      console.error("Could not load team balances:", error.message)
      setTeamBalancesLoading(false)
      return
    }

    const team = (data ?? []).map((employee) => ({
      id: employee.employee_id,
      name: employee.employee_name,
      role: employee.employee_role,
      site: employee.employee_site,
      earns: employee.employee_earns,
      balance: employee.balance,
    }))

    setTeamBalances(team)
    setTeamBalancesLoading(false)
  }

  // Handle the awarding of manager sprinkles/recognition
  const award = async () => {
    const amount = Number(amt)

    if (!amount || amount <= 0) return
    if (target === mgr.id) {
      fireToast("You can't award sprinkles to yourself")
      return
    }
    if (!reason.trim()) {
      fireToast("Add a reason so the award is auditable")
      return
    }

    setSendingAward(true)

    const result = await giveManagerAward({
      recipientId: target,
      amount,
      reason: reason.trim(),
    })

    setSendingAward(false)

    if (result.error) {
      fireToast(result.error)
      return
    }

    const recipientName = employees.find((employee) => employee.id === target)?.name

    setBudget(result.remaining)
    await loadTeamBalances()
    setReason("")
    sprinkleBurst()
    fireToast(`Awarded ${amount} sprinkles to ${firstName(recipientName)}`)
  }
    /*if (amt <= 0) return;
    if (target === mgr.id) { fireToast("You can't award sprinkles to yourself"); return; }
    if (amt > budget) { fireToast(`Over budget — ${budget} left this month`); return; }
    if (!reason.trim()) { fireToast("Add a reason so the award is auditable"); return; }
    const tn = employees.find((e) => e.id === target)?.name;
    post({ who: target, amt, reason: `${mgr.role} award: ${reason}`, kind: "manager", by: mgr.name });
    setBudget((b) => b - amt); setReason(""); sprinkleBurst();
    fireToast(`Awarded ${amt} sprinkles to ${firstName(tn)}`);
  };*/
  const pct = Math.round((budget / cap) * 100);

  return (
    <div className="grid-main">
      <div>
        <div style={S.heroCard}>
          <div style={{ ...S.heroLabel, marginTop: 12 }}>Discretionary budget left this month</div>
          <div style={S.heroBalance}><SprinkleIcon big /><span>{budgetLoading
  ? "Loading budget…"
  : `${budget}`}</span><span style={S.ofTotal}>/ {cap}</span></div>
          <div style={S.budgetBar}><div style={{ ...S.budgetFill, width: `${pct}%` }} /></div>
          <div style={S.heroLabel}>{mgr.role} · {mgr.name}</div>
          <div style={S.heroWorth}>Caps keep awards fair and costs predictable; budget resets on the 1st. You can't award to yourself.</div>
        </div>

        <div style={S.sectionLabel}>Award sprinkles</div>
        <div style={S.awardCard}>
          <label style={S.fieldLabel}>Team member</label>
          <select value={target} onChange={(e) => setTarget(e.target.value)} style={S.select}>
            {targets.map((e) => <option key={e.id} value={e.id}>{e.name} — {e.role} · {e.site}</option>)}
          </select>
          <label style={S.fieldLabel}>Amount</label>
          <div style={S.amtRow}>
            {[10, 20, 30, 50].map((v) => (
              <button key={v} onClick={() => setAmt(v)} style={{ ...S.amtBtn, ...(amt === v ? S.amtBtnActive : {}) }}>{v}</button>
            ))}
          </div>
          <label style={S.fieldLabel}>Reason (recorded on the ledger)</label>
          <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Stayed late to finish the wholesale batch" style={S.input} />
          <button
            onClick={award}
            disabled={sendingAward}
            style={{
              ...S.primaryBtn,
              opacity: sendingAward ? 0.55 : 1,
            }}
          >
            {sendingAward ? "Posting…" : "Award sprinkles"}
          </button>
        </div>
      </div>

      <aside>
        <div style={S.sectionLabel}>Team balances</div>
        <div style={S.feedCard}>
          {[...teamBalances].sort((a, b) => b.balance - a.balance).map((e) => (
            <div key={e.id} style={S.balRow}>
              <div><div style={S.balName}>{e.name}{e.id === mgr.id ? " (you)" : ""}</div><div style={S.balRole}>{e.role} · {e.site}</div></div>
              <div style={S.balAmt}><SprinkleIcon /> {e.balance}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

/* ---------------- Redemption Queue ---------------- */
function QueueView({ me, redemptions, redemptionsLoading, fulfillRedemption, denyRedemption, fireToast, loadRedemptions }) {
  const [tab, setTab] = useState("pending");
  const pending = redemptions.filter((r) => r.status === "pending");
  const history = redemptions.filter((r) => r.status !== "pending");
  const list = tab === "pending" ? pending : history;
  const ago = (ts) => {
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 60) return `${m}m ago`;
    const h = Math.round(m / 60); return h < 24 ? `${h}h ago` : `${Math.round(h / 24)}d ago`;
  };

  // define action handlers ensure action handlers await database result
  const handleFulfill = async (redemption) => {
    const result = await fulfillRedemption(redemption)

    if (result.error) {
      fireToast(result.error)
      return
    }

    fireToast(`${redemption.prize} marked fulfilled`)
  }

  // define action handlers ensure action handlers await database result
  const handleDeny = async (redemption) => {
    const result = await denyRedemption(redemption)

    if (result.error) {
      fireToast(result.error)
      return
    }

    fireToast(`${redemption.prize} request denied`)
  }

  if (redemptionsLoading) {
    return <div style={S.feedEmpty}>Loading redemption requests…</div>
  };

  return (
    <div className="grid-main">
      <div>
        <div style={S.heroCard}>
          <div style={S.heroLabel}>Fulfillment</div>
          <div style={S.adminTitle}>Redemption queue</div>
          <div style={S.heroWorth}>
            Each redemption emails <b>redemptions@sarasgelato.com</b> and lands here. Sprinkles are deducted only when you mark
            a request fulfilled — so a denied request costs the employee nothing. Approval-gated rewards (PTO, leaving early) are flagged.
          </div>
        </div>

        <div style={S.tabRow}>
          <button onClick={() => setTab("pending")} style={{ ...S.subTab, ...(tab === "pending" ? S.subTabActive : {}) }}>Pending ({pending.length})</button>
          <button onClick={() => setTab("history")} style={{ ...S.subTab, ...(tab === "history" ? S.subTabActive : {}) }}>History ({history.length})</button>
        </div>

        <div style={S.tabFeedCard}>
          {list.length === 0 && <div style={S.feedEmpty}>{tab === "pending" ? "Nothing waiting. New redemptions appear here." : "No handled requests yet."}</div>}
          {list.map((r) => (
            <div key={r.id} style={S.queueRow}>
              <div style={{ flex: 1 }}>
                <div style={S.balName}>{r.whoName} · {r.prize}{r.needsApproval && <span style={S.approveTag}>approval</span>}</div>
                <div style={S.balRole}>
                  {r.cost} sprinkles · {ago(r.ts)}
                  {r.status === "fulfilled" && <span style={{ color: "#2f7d46", fontWeight: 700 }}> · fulfilled by {firstName(r.handledBy || "")}</span>}
                  {r.status === "denied" && <span style={{ color: "#b4453a", fontWeight: 700 }}> · denied by {firstName(r.handledBy || "")}</span>}
                </div>
              </div>
              {r.status === "pending" && (
                <div style={{ display: "flex", gap: 6 }}>
                  <button style={S.fulfillBtn} onClick={() => handleFulfill(r)}>
                    Fulfill
                  </button>

                  <button style={S.denyBtn} onClick={() => handleDeny(r)}>
                    Deny
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <aside>
        <div style={S.sectionLabel}>How fulfillment works</div>
        <div style={S.econCard}>
          <div style={S.econNote}>
            <b>1.</b> Employee redeems → request created, email sent.<br /><br />
            <b>2.</b> You (or a manager/director) fulfill or deny it here.<br /><br />
            <b>3.</b> On fulfill, sprinkles are deducted and the action is logged with your name. On deny, nothing is charged.<br /><br />
            This queue is the source of truth; the email is just the alert. In production the email routes to a shared alias so you can delegate without code changes.
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ---------------- Admin console ---------------- */
function AdminView({ me, allPeople, ledger, postManualAdjustment, addPerson, setInactive, setRole, fireToast }) {
  const [section, setSection] = useState("adjust");
  const active = allPeople.filter((e) => !e.inactive);
  const total = active.reduce((s, e) => s + e.balance, 0);

  return (
    <div className="grid-main">
      <div>
        <div style={S.heroCard}>
          <div style={S.heroLabel}>Admin · {me.name}</div>
          <div style={S.adminTitle}>Manage the program</div>
          <div style={S.heroWorth}>
            Balances are never edited directly — every change is a transaction on an append-only ledger, so the history is always
            auditable and a mistake is just another (correcting) entry. Add people, adjust balances, change roles, or deactivate someone who's left.
          </div>
        </div>

        <div style={S.tabRow}>
          {[["adjust", "Adjust"], ["add", "Add person"], ["people", "People & roles"], ["ledger", "Ledger"], ["rules", "Rules"]].map(([k, l]) => (
            <button key={k} onClick={() => setSection(k)} style={{ ...S.subTab, ...(section === k ? S.subTabActive : {}) }}>{l}</button>
          ))}
        </div>

        {section === "adjust" && <AdjustPanel {...{ active, postManualAdjustment, me, fireToast }} />}
        {section === "add" && <AddPanel {...{ addPerson, me, fireToast }} />}
        {section === "people" && <PeoplePanel {...{ allPeople, setInactive, setRole, me, fireToast }} />}
        {section === "ledger" && <AdminLedgerPanel me={me} />}
        {section === "rules" && <RulesPanel />}
      </div>

      <aside>
        <div style={S.sectionLabel}>Program economics</div>
        <div style={S.econCard}>
          <div style={S.econRow}><span>Sprinkle peg</span><b>$0.07 each</b></div>
          <div style={S.econRow}><span>Active employees</span><b>{active.length}</b></div>
          <div style={S.econRow}><span>Outstanding sprinkles</span><b>{total.toLocaleString()}</b></div>
          <div style={S.econRow}><span>Est. open liability</span><b style={{ color: C.lavDeep }}>{money(total)}</b></div>
          <div style={S.econNote}>Liability is the live sum of the ledger. Every adjustment you make here updates it instantly and leaves a trail.</div>
        </div>

        <div style={{ ...S.sectionLabel, marginTop: 22 }}>Annual expiry</div>
        <div style={S.econCard}>
          <div style={S.econRow}><span>Resets on</span><b>{expiryLabel()}</b></div>
          <div style={S.econRow}><span>Countdown</span><b>{daysUntilExpiry()} days</b></div>
          <div style={S.econNote}>
            "Use it or lose it" — every unredeemed balance zeroes out on the reset date, posted as a ledger entry per person. In
            production this runs automatically; here you can preview it. Sprinkles also expire immediately when someone is deactivated — no payout.
          </div>
          <button
            onClick={() => {
              const affected = active.filter((e) => e.balance > 0);
              if (affected.length === 0) { fireToast("No balances to expire"); return; }
              affected.forEach((e) => post({ who: e.id, amt: -e.balance, reason: `Annual expiry — unredeemed sprinkles reset (${expiryLabel()})`, kind: "admin", by: me.name }));
              fireToast(`Annual expiry posted for ${affected.length} employees`);
            }}
            style={{ ...S.denyBtn, marginTop: 12, width: "100%" }}
          >
            Preview annual expiry (zero all balances)
          </button>
        </div>
      </aside>
    </div>
  );
}

function AdjustPanel({ active, postManualAdjustment, me, fireToast }) {
  const [target, setTarget] = useState(active[0]?.id || "");
  const [amt, setAmt] = useState("");
  const [reason, setReason] = useState("");
  const apply = async () => {
    const n = parseInt(amt, 10);
    if (!n) { fireToast("Enter a non-zero amount (use − to deduct)"); return; }
    if (!reason.trim()) { fireToast("A reason is required for every adjustment"); return; }
    const name = active.find((e) => e.id === target)?.name;

    const result = await postManualAdjustment({
      employeeId: target,
      amount: n,
      reason: reason.trim(),
    });

    if (result.error) {
      fireToast(result.error)
      return
    };

    setAmt(""); setReason("");
    fireToast(`${n > 0 ? "+" : ""}${n} to ${firstName(name)} — logged`);
  };
  return (
    <div style={S.tabFeedCard}>
      <label style={S.fieldLabel}>Employee</label>
      <select value={target} onChange={(e) => setTarget(e.target.value)} style={S.select}>
        {active.map((e) => <option key={e.id} value={e.id}>{e.name} — {e.role} · {e.balance} spr</option>)}
      </select>
      <label style={S.fieldLabel}>Amount (negative to deduct)</label>
      <input value={amt} onChange={(e) => setAmt(e.target.value.replace(/[^-0-9]/g, ""))} placeholder="e.g. 50 or -25" style={S.input} inputMode="numeric" />
      <label style={S.fieldLabel}>Reason (required, recorded on the ledger)</label>
      <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Missed birthday sprinkles in May" style={S.input} />
      <button onClick={apply} style={S.primaryBtn}>Post adjustment</button>
    </div>
  );
}

function AddPanel({ addPerson, me, fireToast }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Gelato Crew");
  const [site, setSite] = useState("Green Bay");
  const [seed, setSeed] = useState("");
  const [email, setEmail] = useState("")
  const [creating, setCreating] = useState(false)

  /*const create = () => {
    if (!name.trim()) { fireToast("Enter a name"); return; }
    const id = nextId("e");
    addPerson({ id, name: name.trim(), role, site, hire: new Date().toLocaleDateString("en-US"), dob: "", worked: 0, balance: 0, earns: role !== "Administrator", seed: parseInt(seed, 10) || 0, _by: me.name });
    setName(""); setSeed("");
    fireToast(`${name.trim()} added as ${role}`);
  };*/
  const create = async () => {
    if (!name.trim()) {
      fireToast("Enter a name")
      return
    }

    if (!email.trim()) {
      fireToast("Enter an email address")
      return
    }

    setCreating(true)

    const result = await addPerson({
      name: name.trim(),
      email: email.trim(),
      role,
      site,
      startingSprinkles: seed,
    })

    setCreating(false)

    if (result.error) {
      fireToast(result.error)
      return
    }

    setName("")
    setEmail("")
    setSeed("")
    fireToast(`${result.employee.employee_name} added as ${role}`)
  }

  return (
    <div style={S.awardCard}>
      <label style={S.fieldLabel}>Full name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="First Last" style={S.input} />
      <label style={S.fieldLabel}>Employee email</label>
      <input
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="employee@example.com"
        style={S.input}
        type="email"
      />
      <label style={S.fieldLabel}>Role</label>
      <select value={role} onChange={(e) => setRole(e.target.value)} style={S.select}>
        {["Gelato Crew", "Store Manager", "Store Director", "Administrator"].map((r) => <option key={r}>{r}</option>)}
      </select>
      <label style={S.fieldLabel}>Location</label>
      <select value={site} onChange={(e) => setSite(e.target.value)} style={S.select}>
        {["Green Bay", "Suamico", "Fish Creek"].map((s) => <option key={s}>{s}</option>)}
      </select>
      <label style={S.fieldLabel}>Starting sprinkles (optional)</label>
      <input value={seed} onChange={(e) => setSeed(e.target.value.replace(/[^0-9]/g, ""))} placeholder="0" style={S.input} inputMode="numeric" />
      <button
        onClick={create}
        disabled={creating}
        style={{
          ...S.primaryBtn,
          opacity: creating ? 0.55 : 1,
        }}
      >
        {creating ? "Adding…" : "Add person"}
      </button>
      <div style={S.econNote}>Partners (Administrator) are created as non-earning. In production this is also where you'd store their QuickBooks Time ID so the hours import auto-matches.</div>
    </div>
  );
}

function PeoplePanel({ allPeople, setInactive, setRole, me, fireToast }) {
  const ROLES = ["Gelato Crew", "Store Manager", "Store Director", "Administrator"];
  return (
    <div style={S.feedCard}>
      {allPeople.map((e) => (
        <div key={e.id} style={{ ...S.queueRow, opacity: e.inactive ? 0.5 : 1 }}>
          <div style={{ flex: 1 }}>
            <div style={S.balName}>{e.name}{e.inactive ? " · inactive" : ""}</div>
            <div style={S.balRole}>{e.site} · {e.balance} sprinkles</div>
          </div>
          <select value={e.role} onChange={(ev) => { setRole(e.id, ev.target.value); fireToast(`${firstName(e.name)} → ${ev.target.value}`); }} style={{ ...S.select, width: 150, padding: "6px 8px", fontSize: 13 }}>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
          <button
            onClick={() => {
              const forfeit = !e.inactive && e.balance > 0;
              setInactive(e.id, !e.inactive, me.name);
              fireToast(e.inactive ? `${firstName(e.name)} reactivated` : forfeit ? `${firstName(e.name)} deactivated — ${e.balance} sprinkles forfeited` : `${firstName(e.name)} deactivated (history kept)`);
            }}
            style={e.inactive ? S.fulfillBtn : S.denyBtn}
          >
            {e.inactive ? "Reactivate" : "Deactivate"}
          </button>
        </div>
      ))}
    </div>
  );
}

function AdminLedgerPanel({ me }) {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadLedgerEntries = async () => {
    setLoading(true)
    setError(null)

    const { data, error } = await supabase.rpc(
      "get_admin_ledger_entries"
    )

    if (error) {
      console.error("Could not load admin ledger:", error.message)
      setError(error.message)
      setLoading(false)
      return
    }

    const mappedEntries = (data ?? []).map((row) => ({
      id: row.ledger_id,
      who: row.employee_id,
      whoName: row.employee_name,
      amt: row.amount,
      reason: row.entry_reason,
      kind: row.entry_kind,
      by: row.actor_name,
      ts: new Date(row.created_at).getTime(),
    }))

    setEntries(mappedEntries)
    setLoading(false)
  }

  useEffect(() => {
    loadLedgerEntries()
  }, [me.id])

  const formatDate = (timestamp) =>
    new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })

  if (loading) {
    return <div style={S.feedEmpty}>Loading ledger entries…</div>
  }

  if (error) {
    return (
      <div style={S.feedEmpty}>
        Could not load the ledger: {error}
      </div>
    )
  }

  return (
    <div style={S.feedCard}>
      {entries.length === 0 && (
        <div style={S.feedEmpty}>No ledger transactions yet.</div>
      )}

      {entries.slice(0, 60).map((entry) => (
        <div key={entry.id} style={S.feedRow}>
          <div style={S.feedText}>
            <b>{entry.whoName}</b> — {entry.reason}

            <div style={{ fontSize: 11, color: C.sub }}>
              {formatDate(entry.ts)}
              {entry.by ? ` · by ${entry.by}` : " · system"}
              {` · ${entry.kind}`}
            </div>
          </div>

          <div
            style={{
              ...S.feedAmt,
              background: entry.amt < 0 ? C.lilac : "#EAF7EE",
              color: entry.amt < 0 ? C.navy : "#2f7d46",
            }}
          >
            {entry.amt > 0 ? "+" : ""}
            {entry.amt}
          </div>
        </div>
      ))}
    </div>
  )
}

function LedgerPanel({ ledger, allPeople }) {
  const nameOf = (id) => allPeople.find((p) => p.id === id)?.name || id;
  const fmt = (ts) => new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return (
    <div style={S.feedCard}>
      {ledger.length === 0 && <div style={S.feedEmpty}>No transactions yet.</div>}
      {ledger.slice(0, 60).map((l) => (
        <div key={l.id} style={S.feedRow}>
          <div style={S.feedText}>
            <b>{nameOf(l.employee_id)}</b> — {l.reason}
            <div style={{ fontSize: 11, color: C.sub }}>{fmt(l.created_at)}{l.created_by ? ` · by ${l.created_by}` : " · system"} · {l.kind}</div>
          </div>
          <div style={{ ...S.feedAmt, background: l.amt < 0 ? C.lilac : "#EAF7EE", color: l.amt < 0 ? C.navy : "#2f7d46" }}>{l.amt > 0 ? "+" : ""}{l.amt}</div>
        </div>
      ))}
    </div>
  );
}

function RulesPanel() {
  return (
    <div style={S.rulesCard}>
      {RULES.map((r) => (
        <div key={r.id} style={S.ruleRow}>
          <div style={S.ruleAmt}>+{r.amt}</div>
          <div><div style={S.ruleLabel}>{r.label}</div><div style={S.ruleNote}>{r.note}</div></div>
          <div style={S.ruleAuto}>{r.tag}</div>
        </div>
      ))}
      {Object.entries(ROLE_BUDGET).map(([role, cap]) => (
        <div key={role} style={S.ruleRow}>
          <div style={{ ...S.ruleAmt, background: C.lilac, color: C.navy }}>{cap}</div>
          <div><div style={S.ruleLabel}>{role} budget</div><div style={S.ruleNote}>Discretionary sprinkles per person / month</div></div>
          <div style={{ ...S.ruleAuto, background: C.navy }}>CAP</div>
        </div>
      ))}
      <div style={S.ruleRow}>
        <div style={{ ...S.ruleAmt, background: C.yellow, color: C.navy }}>⏳</div>
        <div><div style={S.ruleLabel}>Annual expiry</div><div style={S.ruleNote}>Use it or lose it — unredeemed balances reset on {expiryLabel()}</div></div>
        <div style={{ ...S.ruleAuto, background: C.navy }}>POLICY</div>
      </div>
      <div style={S.ruleRow}>
        <div style={{ ...S.ruleAmt, background: C.navy, color: C.white }}>0</div>
        <div><div style={S.ruleLabel}>Forfeiture on departure</div><div style={S.ruleNote}>Sprinkles expire when an employee leaves or is let go — no payout</div></div>
        <div style={{ ...S.ruleAuto, background: C.navy }}>POLICY</div>
      </div>
    </div>
  );
}

/* ---------------- bits ---------------- */
function FeedRow({ f }) {
  const tone = f.kind === "redeem" ? { bg: C.lilac, fg: C.navy, s: "−" }
    : f.kind === "peer" ? { bg: "#FBF6D6", fg: "#8a7400", s: "+" }
    : f.kind === "manager" ? { bg: "#EDE7F5", fg: C.lavDeep, s: "+" }
    : { bg: "#EAF7EE", fg: "#2f7d46", s: "+" };
  return (
    <div style={S.feedRow}>
      <div style={S.feedText}>{f.text}</div>
      <div style={{ ...S.feedAmt, background: tone.bg, color: tone.fg }}>{tone.s}{Math.abs(f.amt)}</div>
    </div>
  );
}
function SprinkleIcon({ big }) {
  const s = big ? 34 : 15;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" style={{ verticalAlign: "middle" }}>
      <g transform="rotate(20 12 12)"><rect x="10.4" y="3" width="3.2" height="9" rx="1.6" fill={C.lav} /></g>
      <g transform="rotate(-35 12 12)"><rect x="10.4" y="11" width="3.2" height="9" rx="1.6" fill={C.lilac} /></g>
      <g transform="rotate(70 12 12)"><rect x="10.4" y="8" width="3.2" height="8" rx="1.6" fill={C.yellow} /></g>
    </svg>
  );
}
function SprinkleBurst() {
  const bits = useMemo(() => Array.from({ length: 18 }).map((_, i) => ({
    id: i, left: 40 + Math.random() * 20, delay: Math.random() * 0.15, rot: Math.random() * 360,
    dx: (Math.random() - 0.5) * 320, color: [C.lav, C.yellow, C.navy, C.lavDeep][i % 4],
  })), []);
  return (
    <div style={S.burstWrap}>
      {bits.map((b) => (
        <span key={b.id} className="sprinkle-bit" style={{ left: `${b.left}%`, background: b.color, animationDelay: `${b.delay}s`, "--dx": `${b.dx}px`, "--rot": `${b.rot}deg` }} />
      ))}
    </div>
  );
}
function Toast({ msg }) { return <div style={S.toast} className="toast-in">{msg}</div>; }
function Footer() {
  return (
    <div style={S.footer}>
      
      <span>
        <span style={S.brandName}>Made with Love</span>
        <img
          src={favicon}
          alt="Sara's Artisan Gelato Favicon"
          width={36}
        />
      </span>
      <p>Handcrafted in Green Bay, Wisconsin</p>
    </div>
  );
}

/* ---------------- styles ---------------- */
const display = `"Segoe UI", system-ui, -apple-system, sans-serif`;
const S = {
  app: { fontFamily: display, color: C.ink, background: C.lilac, minHeight: "100vh", paddingBottom: 40 },
  loginApp: { fontFamily: display, color: C.ink, minHeight: "100vh", paddingBottom: 40 },
  shell: { maxWidth: 1080, margin: "0 auto", padding: "0 20px" },
  header: { backgroundColor: '#ffffff', color: C.ink, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14, borderBottom: `4px solid ${C.lav}`, position: "sticky", top: 0, zIndex: 30 },
  brandRow: { display: "flex", alignItems: "center", gap: 12 },
  brandName: { fontFamily: `"Brush Script MT","Segoe Script",cursive`, fontSize: 30, lineHeight: 1, color: C.navy },
  brandSub: { fontSize: 11, letterSpacing: 1.5, fontWeight: "bold", textTransform: "uppercase", color: C.navy, marginTop: 2 },
  tabs: { display: "flex", gap: 6, background: "rgba(255,255,255,0.08)", padding: 4, borderRadius: 12 },
  tab: { border: "none", background: "transparent", color: C.navy, padding: "8px 16px", borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: display },
  tabActive: { background: C.lav, color: "#ffffff" },
  heroCard: { backgroundColor: C.navy, backgroundSize: "auto 100%", backgroundPosition: "right center", backgroundRepeat: "no-repeat", backgroundImage: `url(${pointsCardBG})`, color: C.white, borderRadius: 20, padding: "26px 28px", marginTop: 24, boxShadow: "0 16px 40px -22px rgba(49,57,76,0.7)" },
  heroLabel: { textAlign: "left", fontSize: 14, fontWeight: "bold", letterSpacing: 1.4, textTransform: "uppercase", color: C.lav },
  heroBalance: { fontSize: 56, fontWeight: 800, display: "flex", alignItems: "center", gap: 12, marginTop: 4, lineHeight: 1 },
  ofTotal: { fontSize: 24, color: "#9AA1B5", fontWeight: 600 },
  heroWorth: { color: "#ffffff", textAlign: "left", marginTop: 10, fontSize: 14, lineHeight: 1.5 },
  expiryChip: { marginTop: 12, background: "rgba(255,216,0,0.16)", color: C.yellow, border: `1px solid rgba(255,216,0,0.4)`, borderRadius: 10, padding: "8px 12px", fontSize: 12.5, fontWeight: 600 },
  adminTitle: { fontSize: 30, fontWeight: 800, marginTop: 2, textAlign: "left" },
  loginWrap: { minHeight: "100vh", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundImage: `url(${loginBG})`, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backgroundColor: C.lilac},
  loginCard: { background: C.white, borderRadius: 22, padding: "34px 30px", width: "100%", maxWidth: 380, boxShadow: "0 24px 60px -28px rgba(0,0,0,0.6)" },
  loginBrand: { fontFamily: `"Brush Script MT","Segoe Script",cursive`, fontSize: 38, color: C.navy, textAlign: "center", lineHeight: 1 },
  loginSub: { fontSize: 12, fontWeight: "bold", letterSpacing: 1.5, textTransform: "uppercase", color: C.ink, textAlign: "center", marginTop: 2, marginBottom: 22 },
  loginNote: { fontSize: 12, color: C.sub, marginTop: 16, lineHeight: 1.55 },
  userBox: { display: "flex", alignItems: "center", gap: 10 },
  userName: { fontSize: 13, color: C.lav, fontWeight: 600 },
  logoutBtn: { border: `2px solid ${C.lav}`, background: "transparent", color: C.lav, padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: display },
  badge: { background: C.yellow, color: C.navy, fontSize: 11, fontWeight: 800, borderRadius: 999, padding: "1px 7px", marginLeft: 7 },
  tabRow: { display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" },
  subTab: { border: `1px solid ${C.lilacBorder}`, background: C.white, color: C.sub, padding: "8px 16px", borderTopLeftRadius: 10, borderTopRightRadius: 10, fontSize: 13.5, cursor: "pointer", fontFamily: display, fontWeight: 700 },
  subTabActive: { background: C.navy, color: C.white, borderColor: C.navy },
  queueRow: { display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderBottom: `1px solid ${C.lilac}` },
  approveTag: { background: C.yellow, color: C.navy, fontSize: 10, fontWeight: 800, letterSpacing: 0.5, textTransform: "uppercase", borderRadius: 5, padding: "2px 6px", marginLeft: 8 },
  fulfillBtn: { background: C.navy, color: C.white, border: "none", borderRadius: 9, padding: "8px 13px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: display, whiteSpace: "nowrap" },
  denyBtn: { background: C.white, color: C.sub, border: `1px solid ${C.lilacBorder}`, borderRadius: 9, padding: "8px 13px", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: display, whiteSpace: "nowrap" },
  sectionLabel: { fontSize: 14, textAlign: "left", fontWeight: 800, letterSpacing: 1.4, textTransform: "uppercase", color: C.navy, margin: "26px 0 12px" },
  earnGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: 10 },
  earnChip: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderRadius: 12, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 2 },
  earnAmt: { fontWeight: 800, color: C.lavDeep, fontSize: 18 },
  earnLabel: { fontSize: 12.5, color: C.sub },
  tierFilter: { display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" },
  filterBtn: { border: `1px solid ${C.lilacBorder}`, background: C.white, color: C.sub, padding: "6px 14px", borderRadius: 999, fontSize: 13, cursor: "pointer", fontFamily: display, fontWeight: 600 },
  filterBtnActive: { background: C.navy, color: C.white, borderColor: C.navy },

  prizeGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: 12 },
  prizeCard: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderRadius: 16, padding: 16, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 5 },
  prizeEmoji: { fontSize: 34 },
  prizeName: { fontWeight: 700, fontSize: 14, color: C.navy, minHeight: 34 },
  prizeMeta: { fontSize: 11, letterSpacing: 0.4, color: C.lavDeep, minHeight: 26 },
  redeemBtn: { marginTop: 4, background: C.lav, color: C.navy, border: "none", borderRadius: 999, padding: "8px 16px", fontWeight: 800, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6, fontFamily: display, fontSize: 14 },
  redeemBtnLocked: { background: C.lilac, color: C.sub, cursor: "not-allowed" },
  peerCard: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderRadius: 16, padding: 16, display: "flex", flexDirection: "column", gap: 10 },
  peerMeta: { fontSize: 13, color: C.sub },
  feedCard: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderRadius: 16, padding: 8, display: "flex", flexDirection: "column", maxHeight: 520, overflowY: "auto" },
  tabFeedCard: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderBottomRightRadius: 16, borderBottomLeftRadius: 16, padding: 8, display: "flex", flexDirection: "column", maxHeight: 520, overflowY: "auto" },
  feedEmpty: { color: C.sub, fontSize: 13, padding: 16, textAlign: "center" },
  feedRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "10px 12px", borderBottom: `1px solid ${C.lilac}` },
  feedText: { fontSize: 13, color: C.navy, lineHeight: 1.35 },
  feedAmt: { fontWeight: 800, fontSize: 13, borderRadius: 999, padding: "3px 10px", whiteSpace: "nowrap" },
  balRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 12px", borderBottom: `1px solid ${C.lilac}` },
  balName: { fontWeight: 700, fontSize: 14, color: C.navy },
  balRole: { fontSize: 12, color: C.sub },
  balAmt: { fontWeight: 800, color: C.lavDeep, display: "flex", alignItems: "center", gap: 5 },
  awardCard: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderRadius: 16, padding: 18, display: "flex", flexDirection: "column", gap: 8 },
  fieldLabel: { fontSize: 12, fontWeight: 700, color: C.navy, marginTop: 6, textAlign: "left", textTransform: "uppercase", letterSpacing: 0.6 },
  amtRow: { display: "flex", gap: 8 },
  amtBtn: { flex: 1, border: `1px solid ${C.lilacBorder}`, background: C.white, padding: "10px 0", borderRadius: 10, fontWeight: 800, cursor: "pointer", color: C.sub, fontFamily: display, fontSize: 15 },
  amtBtnActive: { background: C.lav, color: C.navy, borderColor: C.lav },
  budgetBar: { height: 8, background: "rgba(255,255,255,0.18)", borderRadius: 999, marginTop: 14, overflow: "hidden" },
  budgetFill: { height: "100%", background: C.lav, borderRadius: 999, transition: "width .5s ease" },
  logBox: { marginTop: 14, background: C.navyDeep, borderRadius: 12, padding: 14, minHeight: 80, maxHeight: 220, overflowY: "auto" },
  logLine: { fontFamily: "ui-monospace, monospace", fontSize: 12.5, color: "#D7DBE6", padding: "3px 0" },
  rulesCard: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderRadius: 16, overflow: "hidden" },
  ruleRow: { display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderBottom: `1px solid ${C.lilac}` },
  ruleAmt: { background: C.lav, color: C.navy, fontWeight: 800, borderRadius: 10, minWidth: 46, textAlign: "center", padding: "8px 6px", fontSize: 15 },
  ruleLabel: { fontWeight: 700, color: C.navy, fontSize: 14.5 },
  ruleNote: { fontSize: 12.5, color: C.sub },
  ruleAuto: { marginLeft: "auto", fontSize: 10, fontWeight: 800, letterSpacing: 1, color: C.white, background: C.lavDeep, padding: "4px 8px", borderRadius: 6 },
  econCard: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderRadius: 16, padding: 16 },
  econRow: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.lilac}`, fontSize: 14, color: C.navy },
  econNote: { fontSize: 12.5, color: C.sub, marginTop: 10, lineHeight: 1.5 },
  partnerCard: { background: C.white, border: `1px solid ${C.lilacBorder}`, borderRadius: 16, padding: 22, marginTop: 4 },
  partnerTitle: { fontWeight: 800, color: C.navy, fontSize: 18, marginBottom: 6 },
  partnerBody: { fontSize: 14, color: C.sub, lineHeight: 1.6 },
  select: { padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.navy}`, fontSize: 14, fontFamily: display, color: C.navy, background: C.white, width: "100%" },
  input: { padding: "10px 12px", background: "#ffffff", borderRadius: 10, border: `1px solid ${C.navy}`, fontSize: 14, fontFamily: display, color: C.navy, width: "100%", boxSizing: "border-box" },
  primaryBtn: { background: C.navy, color: C.white, border: "none", borderRadius: 12, padding: "12px 18px", fontWeight: 800, cursor: "pointer", fontFamily: display, fontSize: 15, marginTop: 6 },
  btnBusy: { opacity: 0.6, cursor: "wait" },
  toast: { position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: C.navy, color: C.white, padding: "13px 22px", borderRadius: 999, fontWeight: 700, fontSize: 14, boxShadow: "0 14px 34px -14px rgba(0,0,0,0.5)", zIndex: 60, border: `2px solid ${C.lav}` },
  burstWrap: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 55, overflow: "hidden" },
  footer: { textAlign: "center", color: C.sub, fontSize: 12.5, marginTop: 34, display: "flex", gap: 8, alignItems: "center", justifyContent: "center" },
};
const CSS = `
  * { box-sizing: border-box; }
  body { margin: 0; }
  .grid-main { display: grid; grid-template-columns: 1fr 340px; gap: 26px; align-items: start; }
  @media (max-width: 860px) { .grid-main { grid-template-columns: 1fr; } }
  select:focus, input:focus, button:focus-visible { outline: 3px solid ${C.lavDeep}; outline-offset: 1px; }
  button { transition: transform .08s ease, filter .15s ease; }
  button:hover { filter: brightness(1.04); }
  button:active { transform: translateY(1px); }
  .toast-in { animation: toastIn .25s ease; }
  @keyframes toastIn { from { opacity: 0; transform: translate(-50%, 12px); } to { opacity: 1; transform: translate(-50%, 0); } }
  .sprinkle-bit { position: absolute; top: 46%; width: 7px; height: 16px; border-radius: 4px; animation: fall 1.1s cubic-bezier(.2,.6,.3,1) forwards; }
  @keyframes fall { 0% { opacity: 1; transform: translate(0,0) rotate(0deg); } 100% { opacity: 0; transform: translate(var(--dx), 120vh) rotate(var(--rot)); } }
  @media (prefers-reduced-motion: reduce) { .sprinkle-bit { animation: none; opacity: 0; } .toast-in { animation: none; } button { transition: none; } }
`;
