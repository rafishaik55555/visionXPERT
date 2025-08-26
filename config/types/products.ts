export interface MiscProduct {
  ProductName: string;
  ProductPrice: number;
}

export interface ServiceProduct extends MiscProduct {
  Provider: string;
}

export type MiscellaneousProductList = Record<string, MiscProduct>;
export type ServiceProductList = Record<string, ServiceProduct>;
