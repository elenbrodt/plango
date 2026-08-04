import {
  CondicaoPagamento,
  useFormDataStore,
  WishListItem,
} from "@/stores/useFormDataStore";
import { useState } from "react";
import Button from "./button";
import { Input } from "./input";
import api from "@/api";
import { toast } from "react-toastify";
import {
  PlanejamentoFinanceiro,
  useReportDataStore,
} from "@/stores/useReportDataStore";
import UseMoneyMask from "@/utils/useMoneyMask";
import UsePercentageMask from "@/utils/usePercentageMask";
import { formatFloat } from "@/utils/formatFloat";

export const StepTwo = ({
  handleNextStep,
  handlePreviousStep,
}: {
  handleNextStep: () => void;
  handlePreviousStep: () => void;
}) => {
  const { formData, setFormData } = useFormDataStore();

  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [condicaoPagamento, setCondicaoPagamento] = useState<CondicaoPagamento>(
    CondicaoPagamento.AVISTA,
  );
  const [descontoAvista, setDescontoAvista] = useState("");

  const [listaDesejos, setListaDesejos] = useState<WishListItem[]>(
    formData.wishlist || [],
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setData } = useReportDataStore();

  const limparFormularioItem = () => {
    setDescricao("");
    setValor("");
    setCondicaoPagamento(CondicaoPagamento.AVISTA);
    setDescontoAvista("");
  };

  const handleAddItem = () => {
    if (!descricao.trim() || !valor.trim()) return;

    const novoItem: WishListItem = {
      id: crypto.randomUUID(),
      descricao: descricao.trim(),
      valor: Number(valor),
      condicao_pagamento: condicaoPagamento,
      desconto_avista_percentual:
        condicaoPagamento === CondicaoPagamento.AVISTA && descontoAvista
          ? Number(descontoAvista)
          : undefined,
    };

    setListaDesejos((prev) => [...prev, novoItem]);
    limparFormularioItem();
  };

  const handleRemoveItem = (id: string) => {
    setListaDesejos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleGerarPlanejamento = async () => {
    setIsSubmitting(true);

    const payload = {
      renda_mensal: Number(formData.renda_mensal),
      gastos_fixos: Number(formData.gastos_fixos),
      faturas_cartao_previstas: formData.faturas_cartao_previstas,
      wishlist: listaDesejos.map(({ id, ...item }) => item),
    };

    setFormData("wishlist", listaDesejos);

    try {
      const resp = await api<PlanejamentoFinanceiro>({
        page: "api/planejamento",
        met: "POST",
        body: payload,
      });
      setData(resp);

      handleNextStep();
    } catch (error) {
      toast.error("Erro ao gerar planejamento. Tente novamente.");
      console.error("Erro ao gerar planejamento:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center w-full px-8 py-5 gap-y-2">
      <div className="flex flex-1 flex-col gap-4 items-center justify-center w-full max-w-4xl">
        <h3 className="text-2xl font-bold text-primary">Lista de Desejos</h3>
        <p className="max-w-xl">
          Informe seus Itens Desejados na Lista de Desejos. Agora você informa
          quais itens você está desejando adquirir nos próximos meses.
        </p>
        <div className="flex gap-2 w-full flex-col md:flex-row">
          {/* Formulário do item */}
          <div className="grid grid-cols-2 gap-4 bg-slate-200 py-4 px-8 rounded-lg w-full">
            <div>
              <Input
                label="Descrição do Item"
                value={descricao}
                placeholder="Bolsa de praia..."
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>
            <div>
              <Input
                label="Valor"
                value={UseMoneyMask(Number(valor))}
                onChange={(e) => setValor(formatFloat(e.target.value))}
              />
            </div>
            <div>
              <div className="flex justify-between items-center text-sm text-black">
                <label className="text-xs 2xl:text-sm">
                  Condições de pagamento
                </label>
              </div>
              <div className="flex gap-2 mt-1 flex-col">
                <label className="flex items-center gap-1 text-sm">
                  <input
                    type="radio"
                    name="condicaoPagamento"
                    checked={condicaoPagamento === CondicaoPagamento.AVISTA}
                    onChange={() =>
                      setCondicaoPagamento(CondicaoPagamento.AVISTA)
                    }
                  />
                  À vista
                </label>
                <label className="flex items-center gap-1 text-sm">
                  <input
                    type="radio"
                    name="condicaoPagamento"
                    checked={condicaoPagamento === CondicaoPagamento.PARCELADO}
                    onChange={() =>
                      setCondicaoPagamento(CondicaoPagamento.PARCELADO)
                    }
                  />
                  Parcelado
                </label>
              </div>
            </div>
            <div>
              <Input
                label="Desconto à vista % (caso houver)"
                percentage={true}
                placeholder="0%"
                value={UsePercentageMask(descontoAvista)}
                onChange={(e) => setDescontoAvista(e.target.value)}
                disabled={condicaoPagamento === CondicaoPagamento.PARCELADO}
              />
            </div>
            <div className="col-span-2 flex justify-end">
              <Button
                onClick={handleAddItem}
                className="bg-secondary text-primary h-fit font-semibold hover:text-secondary hover:bg-primary/80"
              >
                Adicionar
              </Button>
            </div>
          </div>

          {/* Lista incremental */}
          <div className="flex flex-col gap-4 bg-slate-200 py-4 px-8 rounded-lg w-full overflow-y-auto max-h-96 lg:max-h-72 ">
            <h4 className="text-xl font-bold text-primary text-center">
              Lista de Desejos
            </h4>
            <div className="flex flex-col gap-2">
              {listaDesejos.length === 0 && (
                <p className="text-sm text-gray-500">
                  Nenhum item adicionado ainda.
                </p>
              )}
              {listaDesejos.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center bg-white rounded-md px-3 py-2 text-sm"
                >
                  <div>
                    <p className="font-semibold">{item.descricao}</p>
                    <p className="text-xs text-gray-600">
                      {UseMoneyMask(Number(item.valor))} –{" "}
                      {item.condicao_pagamento === CondicaoPagamento.AVISTA
                        ? "À vista"
                        : "Parcelado"}
                      {item.desconto_avista_percentual
                        ? ` (desconto: ${item.desconto_avista_percentual}%)`
                        : ""}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item.id ?? "0")}
                    className="text-red-500 text-xs font-bold cursor-pointer"
                    type="button"
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full justify-between">
        <Button onClick={handlePreviousStep}>Voltar</Button>
        <Button onClick={handleGerarPlanejamento} disabled={isSubmitting}>
          {isSubmitting ? "Gerando..." : "Gerar Planejamento"}
        </Button>
      </div>
    </div>
  );
};
