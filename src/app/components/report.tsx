import { Card } from "./card";

export const Report = () => {
  return (
    <div>
      <h3 className="text-2xl font-bold text-primary">
        Resultado e cronograma
      </h3>
      <div className="flex gap-4 w-full">
        <p>Gráfico pizza</p>
        <Card>
          <p className="font-semibold">Sobra mensal livre</p>
          <p>R$ 200,00</p>
        </Card>
        <Card>
          <p className="font-semibold">Total dos itens desejados</p>
          <p>R$ 200,00</p>
        </Card>
        <Card>
          <p className="font-semibold">Tempo estimado de conclusão</p>
          <p>2 meses</p>
        </Card>
      </div>
      <div className="flex gap-4 w-full">
        <Card>
          <p className="font-semibold">Item 1</p>
        </Card>
        <Card>
          <p className="font-semibold">Item 1</p>
        </Card>
        <Card>
          <p className="font-semibold">Item 1</p>
        </Card>
        <p> gráfico por mÊs</p>
      </div>
    </div>
  );
};
