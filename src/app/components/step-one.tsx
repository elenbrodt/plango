import Button from "./button";
import { Input } from "./input";

export const StepOne = ({ handleNextStep }: { handleNextStep: () => void }) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center w-full px-8 py-5">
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
              <Input label="" />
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
              <Input label="" />
            </div>
          </div>
          <hr className="border-slate-300" />
          <div className="flex w-full justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-lg font-semibold text-primary">
                Gastos previstos:
              </p>
              <p className="text-sm text-text/70 max-w-52">
                Para os próximos mesess, quanto está a sua fatura do cartão de
                crédito?
              </p>
            </div>
            <div className="flex flex-col">
              <div className="flex gap-2 items-center">
                <span className="text-sm text-nowrap">Mês 1</span>
                <Input label="" />
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-sm text-nowrap">Mês 2</span>
                <Input label="" />
              </div>
              <div className="flex gap-2 items-center">
                <span className="text-sm text-nowrap">Mês 3</span>
                <Input label="" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="self-end">
        <Button onClick={handleNextStep}>Próximo</Button>
      </div>
    </div>
  );
};
