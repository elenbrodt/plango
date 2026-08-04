import { create } from "zustand";
import { persist } from "zustand/middleware";
export enum CondicaoPagamento {
  AVISTA = "AVISTA",
  PARCELADO = "PARCELADO",
}

export type WishListItem = {
  id?: string;
  descricao: string;
  valor: number | null;
  desconto_avista_percentual?: number | null;
  condicao_pagamento: CondicaoPagamento;
};

export type FormDataType = {
  renda_mensal: number | null;
  gastos_fixos: number | null;
  faturas_cartao_previstas: number[] | null;
  parcelas_restantes: number | null;
  wishlist: WishListItem[] | null;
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
    id: "1",
    descricao: null,
    valor: null,
    desconto_avista_percentual: null,
    condicao_pagamento: CondicaoPagamento.AVISTA,
  },
];

const FormDataInitialState = {
  renda_mensal: null,
  gastos_fixos: null,
  faturas_cartao_previstas: null,
  parcelas_restantes: null,
  wishlist: null,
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
