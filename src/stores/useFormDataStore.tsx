import { create } from "zustand";
import { persist } from "zustand/middleware";
export enum CondicaoPagamento {
  AVISTA = "AVISTA",
  PARCELADO = "PARCELADO",
}

export type WishListItem = {
  id?: string;
  descricao: string;
  valor: number;
  desconto_avista_percentual?: number;
  condicao_pagamento: CondicaoPagamento;
};

export type FormDataType = {
  renda_mensal: number;
  gastos_fixos: number;
  faturas_cartao_previstas: number[];
  parcelas_restantes: number;
  wishlist: WishListItem[];
};

type FormDataStore = {
  formData: FormDataType;
  setFormData: (
    field: keyof FormDataType,
    value: string | WishListItem[] | number | number[],
  ) => void;
  reset: () => void;
};

const WishListItemInitialState = [
  {
    descricao: "Bolsa de praia",
    valor: 120,
    desconto_avista_percentual: 0,
    condicao_pagamento: CondicaoPagamento.AVISTA,
  },
];

const FormDataInitialState = {
  renda_mensal: 0.0,
  gastos_fixos: 0.0,
  faturas_cartao_previstas: [0, 0, 0],
  parcelas_restantes: 0.0,
  wishlist: WishListItemInitialState,
};

export const useFormDataStore = create<FormDataStore>()(
  persist(
    (set) => ({
      formData: FormDataInitialState,
      setFormData: (field, value) =>
        set((state) => ({
          formData: { ...state.formData, [field]: value },
        })),
      reset: () => set({ formData: FormDataInitialState }),
    }),
    {
      name: "form-data-storage", // chave no localStorage
    },
  ),
);
