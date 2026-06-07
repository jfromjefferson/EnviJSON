import { useState, useMemo } from "react";
import type { StockPayload } from "../types/enviando";
import JsonPreview from "./JsonPreview";

export default function StockForm() {
  const [slug, setSlug] = useState("");
  const [code, setCode] = useState("");
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState("0");

  const payload = useMemo((): StockPayload | null => {
    if (!code || !address) return null;
    return {
      code,
      address,
      quantity: Number(quantity) || 0,
    };
  }, [code, address, quantity]);

  const fillSample = () => {
    setSlug("minha-conta");
    setCode(`SKU${Math.floor(Math.random() * 9000 + 1000)}`);
    setAddress(`${["A1", "B2", "C3", "D4"][Math.floor(Math.random() * 4)]}-${Math.floor(Math.random() * 20 + 1)}-MOV-${Math.floor(Math.random() * 10 + 1)}-${Math.floor(Math.random() * 5 + 1)}`);
    setQuantity(String(Math.floor(Math.random() * 5000) + 100));
  };

  const endpoint = `POST /webapi/stock/product/${slug || "SLUG"}`;

  return (
    <div>
      <h4 className="mb-3">
        Estoque
        <button type="button" className="btn btn-outline-secondary btn-sm ms-3" onClick={fillSample}>Dados de exemplo</button>
      </h4>

      <div className="mb-3">
        <label className="form-label">Slug da conta</label>
        <input className="form-control" value={slug} onChange={e => setSlug(e.target.value)} placeholder="minha-conta" />
      </div>

      <div className="mb-3">
        <label className="form-label">Código do produto (SKU) *</label>
        <input className="form-control" value={code} onChange={e => setCode(e.target.value)} placeholder="BALA5073" />
      </div>

      <div className="mb-3">
        <label className="form-label">Endereço *</label>
        <input className="form-control" value={address} onChange={e => setAddress(e.target.value)} placeholder="A1-1-MOV-1-1" />
      </div>

      <div className="mb-3">
        <label className="form-label">Quantidade</label>
        <input type="number" className="form-control" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="1000" />
      </div>

      <div className="endpoint-badge">Endpoint: <code>{endpoint}</code></div>
      <JsonPreview data={payload} label="Estoque" />
    </div>
  );
}
