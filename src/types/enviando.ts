export interface ProductPayload {
  code: string;
  gtin: string;
  description: string;
  is_active: boolean;
  external_stock: number;
  minimal_stock?: number;
  published_stock: number;
  unitary_value: number;
  url_image: string;
  weight: number;
}

export interface UpdateProductPayload {
  id: number;
  code?: string;
  gtin?: string;
  description?: string;
  is_active?: boolean;
  external_stock?: number;
  minimal_stock?: number;
  published_stock?: number;
  unitary_value?: number;
  url_image?: string;
  weight?: number;
}

export interface StockPayload {
  code: string;
  address: string;
  quantity: number;
}

export interface OrderItem {
  item: {
    code: string;
    gtin: string;
    description: string;
    quantity: number;
  };
}

export interface OrderKit {
  item: {
    code: string;
    gtin: string;
    description: string;
    quantity: number;
    unitaryValue: number;
    weight: number;
  };
}

export interface OrderClient {
  name: string;
  cnpj: string;
  email: string;
  cellPhone: string;
  city: string;
  province: string;
  postalCode: string;
  district: string;
  number: string;
  address: string;
  complement: string;
}

export interface OrderTransportVolume {
  volume: {
    idService: string;
  };
}

export interface OrderTransport {
  volumes: OrderTransportVolume[];
  addressDelivery: OrderClient;
}

export interface OrderInvoice {
  series: string;
  number: string;
  accessKey: string;
  situation: string;
  value: string;
  issueDate: string;
  xml: string;
}

export interface OrderTracking {
  trackingCode: string;
  label: string;
}

export interface OrderPayload {
  number: string;
  date: string;
  store: string;
  situation: string;
  items: OrderItem[];
  kits: OrderKit[];
  client: OrderClient;
  transport: OrderTransport;
  invoice?: OrderInvoice;
  tracking?: OrderTracking;
}

export const ORDER_SITUATIONS: Record<string, string> = {
  "Em Aberto": "Em Aberto",
  "Atendido": "Atendido",
  "Cancelado": "Cancelado",
  "Em andamento": "Em andamento",
  "Venda Agenciada": "Venda Agenciada",
  "Em digitação": "Em digitação",
  "Verificado": "Verificado",
};

export const INVOICE_SITUATIONS: Record<string, string> = {
  "1": "Pendente",
  "2": "Cancelada",
  "3": "Aguardando recibo",
  "4": "Rejeitada",
  "5": "Autorizada",
  "6": "Emitida DANFE",
  "7": "Registrada",
  "8": "Aguardando protocolo",
  "9": "Denegada",
  "10": "Consulta situação",
  "11": "Bloqueada",
};
