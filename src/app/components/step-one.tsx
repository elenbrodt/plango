import { useFormDataStore } from "@/stores/useFormDataStore";
import { Input } from "./input";
import UseMoneyMask from "@/utils/useMoneyMask";
import { formatFloat } from "@/utils/formatFloat";
import Button from "./button";

export const StepOne = ({
  handleNextStep,
  handlePreviousStep,
}: {
  handleNextStep: () => void;
  handlePreviousStep: () => void;
}) => {
  const { formData, setFormData } = useFormDataStore();

  const faturas = formData.faturas_cartao_previstas ?? [0, 0, 0];

  const handleFaturaChange = (index: number, valor: number) => {
    const novasFaturas = [...faturas];
    novasFaturas[index] = valor;
    setFormData("faturas_cartao_previstas", novasFaturas);
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    handleNextStep();
  };

  return (
    <form
      className="flex flex-1 flex-col items-center justify-center w-full px-8 py-5 gap-y-2"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-1 flex-col gap-4 items-center justify-center w-full max-w-xl">
        <h3 className="text-2xl font-bold text-primary">Cenário atual</h3>
        <p>
          Informe os <strong>valores mensais</strong> com base na média dos
          últimos meses.
        </p>

        <div className="flex flex-col gap-4 bg-slate-200 py-4 px-8 rounded-lg w-full">
          <div className="flex w-full justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-lg font-semibold text-primary">Renda:</p>
              <p className="text-sm text-text/70 max-w-52">
                Insira quanto você recebeu de salário ou prestando serviços
              </p>
            </div>
            <div>
              <Input
                label=""
                required
                value={UseMoneyMask(formData.renda_mensal)}
                onChange={(e) =>
                  setFormData("renda_mensal", formatFloat(e.target.value))
                }
              />
            </div>
          </div>
          <hr className="border-slate-300" />
          <div className="flex w-full justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-lg font-semibold text-primary">
                Gastos fixos:
              </p>
              <p className="text-sm text-text/70 max-w-52">
                Insira a soma dos seus gastos fixos como aluguel, internet, água
              </p>
            </div>
            <div>
              <Input
                label=""
                required
                value={UseMoneyMask(formData.gastos_fixos)}
                onChange={(e) =>
                  setFormData("gastos_fixos", formatFloat(e.target.value))
                }
              />
            </div>
          </div>
          <hr className="border-slate-300" />
          <div className="flex w-full justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-lg font-semibold text-primary">
                Faturas previstas do cartão:
              </p>
              <p className="text-sm text-text/70 max-w-52">
                Para os próximos 3 meses, quanto você estima que será a sua
                fatura do cartão de crédito?
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex gap-2 items-center">
                <span className="text-sm text-nowrap">Mês 1</span>
                <Input
                  label=""
                  required
                  value={UseMoneyMask(faturas[0])}
                  onChange={(e) =>
                    handleFaturaChange(0, Number(formatFloat(e.target.value)))
                  }
                />
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-sm text-nowrap">Mês 2</span>
                <Input
                  label=""
                  required
                  value={UseMoneyMask(faturas[1])}
                  onChange={(e) =>
                    handleFaturaChange(1, Number(formatFloat(e.target.value)))
                  }
                />
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-sm text-nowrap">Mês 3</span>
                <Input
                  label=""
                  required
                  value={UseMoneyMask(faturas[2])}
                  onChange={(e) =>
                    handleFaturaChange(2, Number(formatFloat(e.target.value)))
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full justify-between">
        <Button onClick={handlePreviousStep}>Voltar</Button>
        <Button type="submit" onSubmit={handleSubmit}>
          Próximo
        </Button>
      </div>
    </form>
  );
};
