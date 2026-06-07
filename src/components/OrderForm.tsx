import { useState, useMemo, useCallback } from "react";
import type {
  OrderPayload,
  OrderItem,
  OrderKit,
  OrderClient,
  OrderTransportVolume,
  OrderInvoice,
  OrderTracking,
} from "../types/enviando";
import { ORDER_SITUATIONS, INVOICE_SITUATIONS } from "../types/enviando";
import JsonPreview from "./JsonPreview";

const emptyClient = (): OrderClient => ({
  name: "",
  cnpj: "",
  email: "",
  cellPhone: "",
  city: "",
  province: "",
  postalCode: "",
  district: "",
  number: "",
  address: "",
  complement: "",
});

const emptyItem = (): OrderItem => ({
  item: { code: "", gtin: "", description: "", quantity: 1 },
});

const emptyKit = (): OrderKit => ({
  item: { code: "", gtin: "", description: "", quantity: 1, unitaryValue: 0, weight: 0 },
});

const emptyVolume = (): OrderTransportVolume => ({
  volume: { idService: "1" },
});

export default function OrderForm() {
  const [slug, setSlug] = useState("");
  const [number, setNumber] = useState("");
  const [date, setDate] = useState("");
  const [store, setStore] = useState("");
  const [situation, setSituation] = useState("Atendido");
  const [items, setItems] = useState<OrderItem[]>([emptyItem()]);
  const [includeKits, setIncludeKits] = useState(false);
  const [kits, setKits] = useState<OrderKit[]>([emptyKit()]);
  const [client, setClient] = useState<OrderClient>(emptyClient());
  const [sameAddress, setSameAddress] = useState(true);
  const [deliveryAddress, setDeliveryAddress] = useState<OrderClient>(emptyClient());
  const [volumes, setVolumes] = useState<OrderTransportVolume[]>([emptyVolume()]);
  const [includeInvoice, setIncludeInvoice] = useState(false);
  const [invoice, setInvoice] = useState<OrderInvoice>({
    series: "",
    number: "",
    accessKey: "",
    situation: "5",
    value: "",
    issueDate: "",
    xml: "",
  });
  const [includeTracking, setIncludeTracking] = useState(false);
  const [tracking, setTracking] = useState<OrderTracking>({
    trackingCode: "",
    label: "",
  });

  const updateClient = useCallback((field: keyof OrderClient, value: string) => {
    setClient(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateDelivery = useCallback((field: keyof OrderClient, value: string) => {
    setDeliveryAddress(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateItem = useCallback((index: number, field: keyof OrderItem["item"], value: string) => {
    setItems(prev => prev.map((it, i) => {
      if (i !== index) return it;
      return {
        item: { ...it.item, [field]: field === "quantity" ? Number(value) || 1 : value },
      };
    }));
  }, []);

  const updateKit = useCallback((index: number, field: keyof OrderKit["item"], value: string) => {
    setKits(prev => prev.map((k, i) => {
      if (i !== index) return k;
      const numberFields = ["quantity", "unitaryValue", "weight"];
      return {
        item: { ...k.item, [field]: numberFields.includes(field) ? Number(value) || 0 : value },
      };
    }));
  }, []);

  const payload = useMemo((): OrderPayload | null => {
    if (!number || !date || !store) return null;
    const body: OrderPayload = {
      number,
      date,
      store,
      situation,
      items,
      kits: includeKits ? kits : [],
      client,
      transport: {
        volumes,
        addressDelivery: sameAddress ? client : deliveryAddress,
      },
    };
    if (includeInvoice) body.invoice = invoice;
    if (includeTracking) body.tracking = tracking;
    return body;
  }, [number, date, store, situation, items, kits, includeKits, client, volumes, sameAddress, deliveryAddress, includeInvoice, invoice, includeTracking, tracking]);

  const fillSample = () => {
    const rnd = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
    setSlug("minha-conta");
    setNumber(String(Math.floor(Math.random() * 90000 + 10000)));
    const d = new Date();
    d.setDate(d.getDate() - Math.floor(Math.random() * 30));
    setDate(d.toISOString().slice(0, 10));
    setStore(String(Math.floor(Math.random() * 5 + 1)));
    setSituation("Atendido");
    setItems([
      { item: { code: "PRODUTO1", gtin: "1234567890123", description: "Smartphone Galaxy", quantity: 2 } },
      { item: { code: "PRODUTO2", gtin: "9876543210987", description: "Capa protetora", quantity: 3 } },
    ]);
    setIncludeKits(false);
    setClient({
      name: rnd(["João da Silva", "Maria Oliveira", "Carlos Souza", "Ana Pereira"]),
      cnpj: `${Math.floor(Math.random() * 90000000000000 + 10000000000000)}`,
      email: rnd(["joao@email.com", "maria@email.com", "carlos@email.com", "ana@email.com"]),
      cellPhone: `119${Math.floor(Math.random() * 90000000 + 10000000)}`,
      city: rnd(["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba"]),
      province: rnd(["SP", "RJ", "MG", "PR"]),
      postalCode: `${Math.floor(Math.random() * 90000 + 10000)}000`,
      district: rnd(["Centro", "Vila Mariana", "Copacabana", "Savassi"]),
      number: String(Math.floor(Math.random() * 900 + 100)),
      address: rnd(["Rua Brasil", "Avenida Paulista", "Rua das Flores", "Avenida Atlântica"]),
      complement: rnd(["Apto 101", "Casa", "Sala 302", ""]),
    });
    setSameAddress(true);
    setVolumes([{ volume: { idService: "1" } }]);
    setIncludeInvoice(false);
    setIncludeTracking(false);
  };
  const endpoint = `POST /webapi/order/${slug || "SLUG"}`;

  const clientFields = (ct: OrderClient, updater: (field: keyof OrderClient, value: string) => void) => (
    <>
      <div className="row g-2">
        <div className="col-md-6 mb-2">
          <label className="form-label">Nome</label>
          <input className="form-control" value={ct.name} onChange={e => updater("name", e.target.value)} placeholder="João da Silva" />
        </div>
        <div className="col-md-6 mb-2">
          <label className="form-label">CNPJ/CPF</label>
          <input className="form-control" value={ct.cnpj} onChange={e => updater("cnpj", e.target.value)} placeholder="" />
        </div>
      </div>
      <div className="row g-2">
        <div className="col-md-6 mb-2">
          <label className="form-label">E-mail</label>
          <input className="form-control" value={ct.email} onChange={e => updater("email", e.target.value)} placeholder="" />
        </div>
        <div className="col-md-6 mb-2">
          <label className="form-label">Celular</label>
          <input className="form-control" value={ct.cellPhone} onChange={e => updater("cellPhone", e.target.value)} placeholder="" />
        </div>
      </div>
      <div className="row g-2">
        <div className="col-md-4 mb-2">
          <label className="form-label">CEP</label>
          <input className="form-control" value={ct.postalCode} onChange={e => updater("postalCode", e.target.value)} placeholder="12345678" />
        </div>
        <div className="col-md-8 mb-2">
          <label className="form-label">Endereço</label>
          <input className="form-control" value={ct.address} onChange={e => updater("address", e.target.value)} placeholder="Rua Brasil" />
        </div>
      </div>
      <div className="row g-2">
        <div className="col-md-4 mb-2">
          <label className="form-label">Número</label>
          <input className="form-control" value={ct.number} onChange={e => updater("number", e.target.value)} placeholder="123" />
        </div>
        <div className="col-md-4 mb-2">
          <label className="form-label">Complemento</label>
          <input className="form-control" value={ct.complement} onChange={e => updater("complement", e.target.value)} placeholder="" />
        </div>
        <div className="col-md-4 mb-2">
          <label className="form-label">Bairro</label>
          <input className="form-control" value={ct.district} onChange={e => updater("district", e.target.value)} placeholder="Centro" />
        </div>
      </div>
      <div className="row g-2">
        <div className="col-md-6 mb-2">
          <label className="form-label">Cidade</label>
          <input className="form-control" value={ct.city} onChange={e => updater("city", e.target.value)} placeholder="São Paulo" />
        </div>
        <div className="col-md-3 mb-2">
          <label className="form-label">UF</label>
          <input className="form-control" value={ct.province} onChange={e => updater("province", e.target.value)} placeholder="SP" maxLength={2} />
        </div>
      </div>
    </>
  );

  return (
    <div>
      <h4 className="mb-3">
        Pedido
        <button type="button" className="btn btn-outline-secondary btn-sm ms-3" onClick={fillSample}>Dados de exemplo</button>
      </h4>

      <div className="mb-3">
        <label className="form-label">Slug da conta</label>
        <input className="form-control" value={slug} onChange={e => setSlug(e.target.value)} placeholder="minha-conta" />
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <label className="form-label">Número do pedido *</label>
          <input className="form-control" value={number} onChange={e => setNumber(e.target.value)} placeholder="1" />
        </div>
        <div className="col-md-4">
          <label className="form-label">Data do pedido *</label>
          <input type="date" className="form-control" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="col-md-4">
          <label className="form-label">Loja *</label>
          <input className="form-control" value={store} onChange={e => setStore(e.target.value)} placeholder="1" />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Situação</label>
        <select className="form-select" value={situation} onChange={e => setSituation(e.target.value)}>
          {Object.keys(ORDER_SITUATIONS).map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Items */}
      <div className="card mb-3">
        <div className="card-header fw-semibold">Itens do pedido</div>
        <div className="card-body">
          {items.map((it, i) => (
            <div key={i} className="item-block">
              <span className="item-index">Item {i + 1}</span>
              {i > 0 && (
                <button type="button" className="btn btn-sm btn-outline-danger position-absolute top-0 end-0 m-2" onClick={() => setItems(prev => prev.filter((_, j) => j !== i))}>
                  Remover
                </button>
              )}
              <div className="row g-2">
                <div className="col-md-6 mb-2">
                  <label className="form-label">Código</label>
                  <input className="form-control" value={it.item.code} onChange={e => updateItem(i, "code", e.target.value)} placeholder="PRODUTO1" />
                </div>
                <div className="col-md-6 mb-2">
                  <label className="form-label">GTIN</label>
                  <input className="form-control" value={it.item.gtin} onChange={e => updateItem(i, "gtin", e.target.value)} placeholder="123456789" />
                </div>
              </div>
              <div className="row g-2">
                <div className="col-md-8 mb-2">
                  <label className="form-label">Descrição</label>
                  <input className="form-control" value={it.item.description} onChange={e => updateItem(i, "description", e.target.value)} placeholder="Produto 1" />
                </div>
                <div className="col-md-4 mb-2">
                  <label className="form-label">Qtd</label>
                  <input type="number" className="form-control" value={it.item.quantity} onChange={e => updateItem(i, "quantity", e.target.value)} placeholder="1" />
                </div>
              </div>
            </div>
          ))}
          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setItems(prev => [...prev, emptyItem()])}>
            + Adicionar item
          </button>
        </div>
      </div>

      {/* Kits */}
      <div className="card mb-3">
        <div className="card-header">
          <div className="form-check mb-0">
            <input type="checkbox" className="form-check-input" checked={includeKits} onChange={e => setIncludeKits(e.target.checked)} id="includeKits" />
            <label className="form-check-label fw-semibold" htmlFor="includeKits">Kits do pedido</label>
          </div>
        </div>
        {includeKits && (
          <div className="card-body">
            {kits.map((k, i) => (
              <div key={i} className="item-block">
                <span className="item-index">Kit {i + 1}</span>
                {i > 0 && (
                  <button type="button" className="btn btn-sm btn-outline-danger position-absolute top-0 end-0 m-2" onClick={() => setKits(prev => prev.filter((_, j) => j !== i))}>
                    Remover
                  </button>
                )}
                <div className="row g-2">
                  <div className="col-md-6 mb-2">
                    <label className="form-label">Código</label>
                    <input className="form-control" value={k.item.code} onChange={e => updateKit(i, "code", e.target.value)} placeholder="PRODUTO1" />
                  </div>
                  <div className="col-md-6 mb-2">
                    <label className="form-label">GTIN</label>
                    <input className="form-control" value={k.item.gtin} onChange={e => updateKit(i, "gtin", e.target.value)} placeholder="123456789" />
                  </div>
                </div>
                <div className="row g-2">
                  <div className="col-md-8 mb-2">
                    <label className="form-label">Descrição</label>
                    <input className="form-control" value={k.item.description} onChange={e => updateKit(i, "description", e.target.value)} placeholder="Produto 1" />
                  </div>
                  <div className="col-md-4 mb-2">
                    <label className="form-label">Qtd</label>
                    <input type="number" className="form-control" value={k.item.quantity} onChange={e => updateKit(i, "quantity", e.target.value)} placeholder="1" />
                  </div>
                </div>
                <div className="row g-2">
                  <div className="col-md-6 mb-2">
                    <label className="form-label">Valor unitário</label>
                    <input type="number" step="0.01" className="form-control" value={k.item.unitaryValue} onChange={e => updateKit(i, "unitaryValue", e.target.value)} placeholder="10" />
                  </div>
                  <div className="col-md-6 mb-2">
                    <label className="form-label">Peso (kg)</label>
                    <input type="number" step="0.01" className="form-control" value={k.item.weight} onChange={e => updateKit(i, "weight", e.target.value)} placeholder="10" />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setKits(prev => [...prev, emptyKit()])}>
              + Adicionar kit
            </button>
          </div>
        )}
      </div>

      {/* Client */}
      <div className="card mb-3">
        <div className="card-header fw-semibold">Dados do cliente</div>
        <div className="card-body">
          {clientFields(client, updateClient)}
        </div>
      </div>

      {/* Transport */}
      <div className="card mb-3">
        <div className="card-header fw-semibold">Transporte</div>
        <div className="card-body">
          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" checked={sameAddress} onChange={e => setSameAddress(e.target.checked)} id="sameAddress" />
            <label className="form-check-label" htmlFor="sameAddress">Endereço de entrega igual ao do cliente</label>
          </div>

          {!sameAddress && (
            <div className="item-block">
              <span className="item-index">Endereço de entrega</span>
              {clientFields(deliveryAddress, updateDelivery)}
            </div>
          )}

          <label className="form-label">Volumes</label>
          {volumes.map((v, i) => (
            <div key={i} className="volume-row">
              <span className="text-nowrap small">Volume {i + 1}</span>
              <input className="form-control form-control-sm" value={v.volume.idService} onChange={e => {
                setVolumes(prev => prev.map((vol, j) => j === i ? { volume: { idService: e.target.value } } : vol));
              }} placeholder="1" />
              {i > 0 && (
                <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setVolumes(prev => prev.filter((_, j) => j !== i))}>
                  Remover
                </button>
              )}
            </div>
          ))}
          <button type="button" className="btn btn-sm btn-outline-primary mt-1" onClick={() => setVolumes(prev => [...prev, emptyVolume()])}>
            + Adicionar volume
          </button>
        </div>
      </div>

      {/* Invoice */}
      <div className="card mb-3">
        <div className="card-header">
          <div className="form-check mb-0">
            <input type="checkbox" className="form-check-input" checked={includeInvoice} onChange={e => setIncludeInvoice(e.target.checked)} id="includeInvoice" />
            <label className="form-check-label fw-semibold" htmlFor="includeInvoice">Nota fiscal</label>
          </div>
        </div>
        {includeInvoice && (
          <div className="card-body">
            <div className="row g-2">
              <div className="col-md-6 mb-2">
                <label className="form-label">Série</label>
                <input className="form-control" value={invoice.series} onChange={e => setInvoice(p => ({ ...p, series: e.target.value }))} placeholder="1" />
              </div>
              <div className="col-md-6 mb-2">
                <label className="form-label">Número</label>
                <input className="form-control" value={invoice.number} onChange={e => setInvoice(p => ({ ...p, number: e.target.value }))} placeholder="1" />
              </div>
            </div>
            <div className="mb-2">
              <label className="form-label">Chave de acesso</label>
              <input className="form-control" value={invoice.accessKey} onChange={e => setInvoice(p => ({ ...p, accessKey: e.target.value }))} placeholder="12345678901234567890123456789012345678901234" />
            </div>
            <div className="row g-2">
              <div className="col-md-4 mb-2">
                <label className="form-label">Situação</label>
                <select className="form-select" value={invoice.situation} onChange={e => setInvoice(p => ({ ...p, situation: e.target.value }))}>
                  {Object.entries(INVOICE_SITUATIONS).map(([k, v]) => (
                    <option key={k} value={k}>{k} - {v}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-4 mb-2">
                <label className="form-label">Valor</label>
                <input className="form-control" value={invoice.value} onChange={e => setInvoice(p => ({ ...p, value: e.target.value }))} placeholder="500" />
              </div>
              <div className="col-md-4 mb-2">
                <label className="form-label">Data de emissão</label>
                <input type="date" className="form-control" value={invoice.issueDate} onChange={e => setInvoice(p => ({ ...p, issueDate: e.target.value }))} />
              </div>
            </div>
            <div className="mb-2">
              <label className="form-label">XML (base64)</label>
              <textarea rows={3} className="form-control" value={invoice.xml} onChange={e => setInvoice(p => ({ ...p, xml: e.target.value }))} placeholder="Cole o XML em base64 aqui" />
            </div>
          </div>
        )}
      </div>

      {/* Tracking */}
      <div className="card mb-3">
        <div className="card-header">
          <div className="form-check mb-0">
            <input type="checkbox" className="form-check-input" checked={includeTracking} onChange={e => setIncludeTracking(e.target.checked)} id="includeTracking" />
            <label className="form-check-label fw-semibold" htmlFor="includeTracking">Etiqueta de rastreio</label>
          </div>
        </div>
        {includeTracking && (
          <div className="card-body">
            <div className="mb-2">
              <label className="form-label">Código de rastreio</label>
              <input className="form-control" value={tracking.trackingCode} onChange={e => setTracking(p => ({ ...p, trackingCode: e.target.value }))} placeholder="AK123456789BR" />
            </div>
            <div className="mb-2">
              <label className="form-label">Etiqueta PDF (base64)</label>
              <textarea rows={3} className="form-control" value={tracking.label} onChange={e => setTracking(p => ({ ...p, label: e.target.value }))} placeholder="JVBERi0xLjQKMSAwIG9iago8PAovVGl0bGUgKP7/AE..." />
            </div>
          </div>
        )}
      </div>

      <div className="endpoint-badge">Endpoint: <code>{endpoint}</code></div>
      <JsonPreview data={payload} label="Pedido" />
    </div>
  );
}
