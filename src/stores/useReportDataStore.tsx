import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Compra {
  item: string;
  valorOriginal: number;
  valorPago: number;
  metodoRecomendado: string;
  justificativa: string;
}

export interface CronogramaMes {
  mes: string;
  sobraMensal: number;
  saldoAcumuladoFinal: number;
  compras: Compra[];
}

export interface Diagnostico {
  sobraMensalInicial: number;
  totalWishlist: number;
  mesesParaConclusao: string;
  itensNaoPlanejados: Compra[];
}

export interface PlanejamentoFinanceiro {
  diagnostico: Diagnostico;
  cronograma: CronogramaMes[];
}

const planejamentoFinanceiroInitialState: PlanejamentoFinanceiro = {
  diagnostico: {
    sobraMensalInicial: 0,
    totalWishlist: 0,
    mesesParaConclusao: "",
    itensNaoPlanejados: [],
  },
  cronograma: [],
};

interface PlanejamentoFinanceiroState {
  data: PlanejamentoFinanceiro;
  setData: (newData: PlanejamentoFinanceiro) => void;
  clearData: () => void;

  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}

export const useReportDataStore = create<PlanejamentoFinanceiroState>()(
  persist(
    (set) => ({
      data: planejamentoFinanceiroInitialState,

      setData: (newData) =>
        set({
          data: newData,
        }),

      clearData: () =>
        set({
          data: planejamentoFinanceiroInitialState,
        }),

      _hasHydrated: false,

      setHasHydrated: (state) =>
        set({
          _hasHydrated: state,
        }),
    }),
    {
      name: "planejamento-financeiro-storage",

      onRehydrateStorage: (state) => {
        return () => {
          state.setHasHydrated(true);
        };
      },
    },
  ),
);
