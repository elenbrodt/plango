import Button from "./button";

export const Intro = ({ handleNextStep }: { handleNextStep: () => void }) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center w-full px-8 py-5">
      <div className="flex flex-1 flex-col gap-4 items-center justify-center w-full max-w-lg">
        <h3 className="text-2xl font-bold text-primary">
          Pronto para começar?
        </h3>
        <p className="">
          O plango foi desenvolvido para te ajudar a gastar com consciênica no
          que você <strong>gosta</strong> e <strong>quer</strong> para você.
          Planeje quando vai poder comprar um sapato que está desejando ou o
          último lançamento do seu jogo predileto.{" "}
        </p>

        <div className="flex flex-col gap-4">
          <p className="text-lg font-semibold text-primary">
            1. Comece pelo seu cenário atual
          </p>
          <p className="text-lg font-semibold text-primary">
            2. Informe os itens que você deseja na Lista de Desejos
          </p>
          <p className="text-lg font-semibold text-primary">
            3. Receba o planejamento e cronograma para conseguir atender seu
            Item Desejo
          </p>
        </div>
      </div>
      <div className="self-end mt-4">
        <Button onClick={handleNextStep}>Vamos começar!</Button>
      </div>
    </div>
  );
};
