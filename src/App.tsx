import { useState } from "react";
import ProductForm from "./components/ProductForm";
import StockForm from "./components/StockForm";
import OrderForm from "./components/OrderForm";
import { useTheme } from "./context/ThemeContext";

type Tab = "product" | "stock" | "order";

const tabs: { key: Tab; label: string }[] = [
  { key: "product", label: "Produto" },
  { key: "stock", label: "Estoque" },
  { key: "order", label: "Pedido" },
];

function App() {
  const [tab, setTab] = useState<Tab>("product");
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <nav className="navbar navbar-expand border-bottom bg-body-tertiary sticky-top">
        <div className="container-fluid">
          <span className="navbar-brand fw-semibold">EnviJSON</span>
          <ul className="navbar-nav me-auto">
            {tabs.map((t) => (
              <li className="nav-item" key={t.key}>
                <button
                  type="button"
                  className={`nav-link ${tab === t.key ? "active" : ""}`}
                  onClick={() => setTab(t.key)}
                >
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={toggleTheme}
            title={theme === "light" ? "Modo escuro" : "Modo claro"}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </nav>

      <main className="container-fluid py-4" style={{ maxWidth: 1126 }}>
        {tab === "product" && <ProductForm />}
        {tab === "stock" && <StockForm />}
        {tab === "order" && <OrderForm />}
      </main>

      <footer className="border-top py-3 text-center text-body-secondary small">
        EnviJSON &mdash; Gerador de payloads para API Enviando &mdash;{" "}
        <a href="https://proxys.enviando.nordware.io/webapi/docs" target="_blank" rel="noopener" className="text-decoration-none">
          Documentação
        </a>
      </footer>
    </>
  );
}

export default App;
