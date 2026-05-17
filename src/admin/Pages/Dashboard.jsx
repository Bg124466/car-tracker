import { useState } from "react";
import {
  LayoutDashboard,
  Map,
  Car,
  Users,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
} from "lucide-react";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard", key: "dashboard" },
  { icon: Map, label: "Live Map", key: "map" },
  { icon: Car, label: "Vehicles", key: "vehicles" },
  { icon: Users, label: "Users", key: "users" },
  { icon: Bell, label: "Alerts", key: "alerts" },
  { icon: Settings, label: "Settings", key: "settings" },
];

function Sidebar({ active, setActive, collapsed, setCollapsed, dark }) {
  return (
    <aside
      className={`
        ${collapsed ? "w-20" : "w-64"}
        transition-all duration-300
        h-screen
        border-r
        ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}
        flex flex-col
      `}
    >
      {/* Removed Vibran Tracking System title */}

      <div className="flex-1 py-6 px-3 space-y-2">
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;

          return (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-200
                ${
                  isActive
                    ? "bg-green-500 text-white"
                    : dark
                    ? "text-gray-300 hover:bg-gray-800"
                    : "text-gray-700 hover:bg-gray-100"
                }
              `}
            >
              <Icon size={20} />

              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Collapse Button */}
      <div className="p-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`
            w-full flex items-center justify-center py-2 rounded-lg
            ${
              dark
                ? "bg-gray-800 text-white hover:bg-gray-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }
          `}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  );
}

function Topbar({ dark, setDark }) {
  return (
    <header
      className={`
        h-16 border-b px-6 flex items-center justify-between
        ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}
      `}
    >
      <div>
        <h1
          className={`text-xl font-bold ${
            dark ? "text-white" : "text-gray-800"
          }`}
        >
          Dashboard
        </h1>
      </div>

      <button
        onClick={() => setDark(!dark)}
        className={`
          p-2 rounded-lg
          ${
            dark
              ? "bg-gray-800 text-yellow-400"
              : "bg-gray-100 text-gray-700"
          }
        `}
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </header>
  );
}

function DashboardContent({ dark }) {
  const cards = [
    { title: "Vehicles", value: "42" },
    { title: "Trips Today", value: "187" },
    { title: "Alerts", value: "14" },
    { title: "Fuel Usage", value: "3412L" },
  ];

  return (
    <div
      className={`
        flex-1 overflow-y-auto p-6
        ${dark ? "bg-gray-950" : "bg-gray-100"}
      `}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`
              rounded-2xl p-6 shadow-sm
              ${
                dark
                  ? "bg-gray-900 border border-gray-800"
                  : "bg-white border border-gray-200"
              }
            `}
          >
            <p
              className={`text-sm ${
                dark ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {card.title}
            </p>

            <h2
              className={`text-3xl font-bold mt-2 ${
                dark ? "text-white" : "text-gray-900"
              }`}
            >
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Placeholder content */}
      <div
        className={`
          mt-8 rounded-2xl h-96 flex items-center justify-center
          ${
            dark
              ? "bg-gray-900 border border-gray-800 text-gray-400"
              : "bg-white border border-gray-200 text-gray-500"
          }
        `}
      >
        Dashboard Content Here
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        active={active}
        setActive={setActive}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        dark={dark}
      />

      <div className="flex flex-col flex-1">
        <Topbar dark={dark} setDark={setDark} />

        <DashboardContent dark={dark} />
      </div>
    </div>
  );
}