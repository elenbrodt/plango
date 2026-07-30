import Button from "./button";
import { Input } from "./input";

export const StepTwo = ({ handleNextStep }: { handleNextStep: () => void }) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center w-full px-8 py-5">
      <div className="flex flex-1 flex-col gap-4 items-center justify-center w-full max-w-xl">
        <h3 className="text-2xl font-bold text-primary">Lista de Desejos</h3>
        <p>
          Informe seus Itens Desejados na Lista de Desejos. Agora você informa
          quais itens você está desejando adquirir nos próximos meses.
        </p>
        <div className="flex gap-2 w-full">
          <div className="grid grid-cols-2 gap-4 bg-slate-200 py-4 px-8 rounded-lg w-full">
            <div>
              <Input label="Descrição do Item" />
            </div>
            <div>
              <Input label="Valor" />
            </div>
            <div>
              <div className="flex justify-between items-center text-sm text-black">
                <label className="text-xs 2xl:text-sm">
                  Condições de pagamento
                </label>
              </div>
              <p>Radio buttons</p>
            </div>
            <div>
              <Input label="Desconto à vista (caso houver)" />
            </div>
            <Button>Adicionar</Button>
          </div>
          <div className="flex flex-col gap-4 bg-slate-200 py-4 px-8 rounded-lg w-full">
            <h4 className="text-2xl font-bold text-primary">
              Lista de Desejos
            </h4>
            <div>Lista incremental</div>
          </div>
        </div>
      </div>
      <div className="self-end">
        <Button onClick={handleNextStep}>Gerar Planejamento</Button>
      </div>
    </div>
  );
};
