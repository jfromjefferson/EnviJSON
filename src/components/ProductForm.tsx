import { useState, useMemo } from "react";
import type { ProductPayload, UpdateProductPayload } from "../types/enviando";
import JsonPreview from "./JsonPreview";

export default function ProductForm() {
  const [slug, setSlug] = useState("");
  const [mode, setMode] = useState<"create" | "update">("create");
  const [updateId, setUpdateId] = useState("");
  const [code, setCode] = useState("");
  const [gtin, setGtin] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [externalStock, setExternalStock] = useState("0");
  const [minimalStock, setMinimalStock] = useState("");
  const [publishedStock, setPublishedStock] = useState("0");
  const [unitaryValue, setUnitaryValue] = useState("0");
  const [urlImage, setUrlImage] = useState("");
  const [weight, setWeight] = useState("0");

  const payload = useMemo((): ProductPayload | UpdateProductPayload | null => {
    if (mode === "create") {
      if (!code || !description) return null;
      return {
        code,
        gtin,
        description,
        is_active: isActive,
        external_stock: Number(externalStock) || 0,
        minimal_stock: minimalStock ? Number(minimalStock) : undefined,
        published_stock: Number(publishedStock) || 0,
        unitary_value: Number(unitaryValue) || 0,
        url_image: urlImage,
        weight: Number(weight) || 0,
      };
    }
    if (!updateId) return null;
    const p: UpdateProductPayload = { id: Number(updateId) };
    if (code) p.code = code;
    if (gtin) p.gtin = gtin;
    if (description) p.description = description;
    p.is_active = isActive;
    if (externalStock) p.external_stock = Number(externalStock);
    if (minimalStock) p.minimal_stock = Number(minimalStock);
    if (publishedStock) p.published_stock = Number(publishedStock);
    if (unitaryValue) p.unitary_value = Number(unitaryValue);
    if (urlImage) p.url_image = urlImage;
    if (weight) p.weight = Number(weight);
    return p;
  }, [mode, code, gtin, description, isActive, externalStock, minimalStock, publishedStock, unitaryValue, urlImage, weight, updateId]);

  const fillSample = () => {
    setSlug("minha-conta");
    if (mode === "update") setUpdateId("42");
    setCode(`SKU${Math.floor(Math.random() * 9000 + 1000)}`);
    setGtin(`${Math.floor(Math.random() * 900000000000 + 100000000000)}`);
    setDescription(["Bala de goma", "Caneta esferográfica", "Caderno universitário", "Mouse sem fio", "Teclado mecânico"][Math.floor(Math.random() * 5)]);
    setIsActive(Math.random() > 0.2);
    setExternalStock(String(Math.floor(Math.random() * 500)));
    setMinimalStock(String(Math.floor(Math.random() * 100) + 10));
    setPublishedStock(String(Math.floor(Math.random() * 300)));
    setUnitaryValue((Math.random() * 100 + 0.5).toFixed(2));
    setUrlImage("");
    setWeight((Math.random() * 5 + 0.1).toFixed(2));
  };

  const endpoint = mode === "create"
    ? `POST /webapi/product/${slug || "SLUG"}`
    : `PATCH /webapi/product/${updateId || "ID"}/${slug || "SLUG"}`;

  return (
    <div>
      <h4 className="mb-3">
        Produto
        <button type="button" className="btn btn-outline-secondary btn-sm ms-3" onClick={fillSample}>Dados de exemplo</button>
      </h4>

      <div className="mb-3">
        <label className="form-label d-block">Modo</label>
        <div className="btn-group">
          <button type="button" className={`btn btn-sm ${mode === "create" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setMode("create")}>Criar</button>
          <button type="button" className={`btn btn-sm ${mode === "update" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setMode("update")}>Atualizar</button>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Slug da conta</label>
        <input className="form-control" value={slug} onChange={e => setSlug(e.target.value)} placeholder="minha-conta" />
      </div>

      {mode === "update" && (
        <div className="mb-3">
          <label className="form-label">ID do produto *</label>
          <input className="form-control" value={updateId} onChange={e => setUpdateId(e.target.value)} placeholder="123" />
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Código (SKU) {mode === "create" ? "*" : ""}</label>
        <input className="form-control" value={code} onChange={e => setCode(e.target.value)} placeholder="BALA5073" />
      </div>

      <div className="mb-3">
        <label className="form-label">GTIN</label>
        <input className="form-control" value={gtin} onChange={e => setGtin(e.target.value)} placeholder="837349293486" />
      </div>

      <div className="mb-3">
        <label className="form-label">Descrição {mode === "create" ? "*" : ""}</label>
        <input className="form-control" value={description} onChange={e => setDescription(e.target.value)} placeholder="Bala de goma" />
      </div>

      <div className="row g-3 mb-3">
        <div className="col">
          <div className="form-check mt-4">
            <input type="checkbox" className="form-check-input" checked={isActive} onChange={e => setIsActive(e.target.checked)} id="isActive" />
            <label className="form-check-label" htmlFor="isActive">Ativo</label>
          </div>
        </div>
        <div className="col">
          <label className="form-label">Valor unitário</label>
          <input type="number" step="0.01" className="form-control" value={unitaryValue} onChange={e => setUnitaryValue(e.target.value)} placeholder="1.50" />
        </div>
        <div className="col">
          <label className="form-label">Peso (kg)</label>
          <input type="number" step="0.01" className="form-control" value={weight} onChange={e => setWeight(e.target.value)} placeholder="1.68" />
        </div>
      </div>

      <div className="row g-3 mb-3">
        <div className="col">
          <label className="form-label">Estoque externo</label>
          <input type="number" className="form-control" value={externalStock} onChange={e => setExternalStock(e.target.value)} placeholder="100" />
        </div>
        <div className="col">
          <label className="form-label">Estoque mínimo</label>
          <input type="number" className="form-control" value={minimalStock} onChange={e => setMinimalStock(e.target.value)} placeholder="100" />
        </div>
        <div className="col">
          <label className="form-label">Estoque publicado</label>
          <input type="number" className="form-control" value={publishedStock} onChange={e => setPublishedStock(e.target.value)} placeholder="100" />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">URL da imagem</label>
        <input className="form-control" value={urlImage} onChange={e => setUrlImage(e.target.value)} placeholder="https://..." />
      </div>

      <div className="endpoint-badge">Endpoint: <code>{endpoint}</code></div>
      <JsonPreview data={payload} label="Produto" />
    </div>
  );
}
