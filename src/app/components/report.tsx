import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { CheckCircle2, AlertCircle, Trophy, PartyPopper } from "lucide-react";
import { Card } from "./card";
import { ValueType } from "recharts/types/component/DefaultTooltipContent";
import UseMoneyMask from "@/utils/useMoneyMask";
import { useReportDataStore } from "@/stores/useReportDataStore";
import { LiaPiggyBankSolid } from "react-icons/lia";
import { BsBagHeart } from "react-icons/bs";
import { LuCalendarClock } from "react-icons/lu";
import { BiBulb } from "react-icons/bi";
import Button from "./button";
import { useStepStore } from "@/stores/useStepStore";
import { useFormDataStore } from "@/stores/useFormDataStore";

interface CompraItem {
  item: string;
  valorOriginal: number;
  valorPago: number;
  metodoRecomendado: string;
  justificativa: string;
}

interface MesCronograma {
  mes: string;
  sobraMensal: number;
  saldoAcumuladoFinal: number;
  compras: CompraItem[];
}

interface Diagnostico {
  sobraMensalInicial: number;
  totalWishlist: number;
  mesesParaConclusao: string;
}
export function formatPercent(value: number): string {
  const percentage = value * 100;

  const hasDecimals = percentage % 1 !== 0;

  return `${percentage.toLocaleString("pt-BR", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}%`;
}
export interface PlanejamentoResponse {
  diagnostico: Diagnostico;
  cronograma: MesCronograma[];
}

interface TooltipPayloadItem {
  name: string;
  value: number;
  color?: string;
  dataKey: string;
  payload: Record<string, number>;
  id?: number;
}

interface CustomTooltipProps {
  active?: boolean;
  label?: string;
  payload?: TooltipPayloadItem[];
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-300 py-2 rounded shadow-md px-5">
        <div className="flex flex-col gap-y-2">
          {payload.map((entry, index) => (
            <div key={`tooltip-${index} text-nowrap`}>
              <p className="text-sm text-nowrap">{entry.name}:</p>
              <p
                className={`text-xs text-nowrap font-bold ${entry.name === "Total dos Itens Desejados" ? "text-[#81c429]" : "text-[#53ced2]"} `}
              >
                {UseMoneyMask(entry.value)}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const PIE_COLORS = ["#53ced2", "#81c429"]; // teal, pink, purple

type MonthStatus = "liberado" | "aguardando" | "aguarde" | "concluido";

const getMonthStatus = (
  cronograma: MesCronograma[],
  index: number,
): MonthStatus => {
  const mesAtual = cronograma[index];

  if (mesAtual.compras.length > 0) return "liberado";

  const temCompraFutura = cronograma
    .slice(index + 1)
    .some((m) => m.compras.length > 0);

  if (temCompraFutura) return "aguardando";

  const jaComprouAntes = cronograma
    .slice(0, index)
    .some((m) => m.compras.length > 0);

  return jaComprouAntes ? "concluido" : "aguarde";
};

const STATUS_CONFIG: Record<
  MonthStatus,
  { label: string; icon: React.ReactNode; className: string }
> = {
  liberado: {
    label: "Liberado para Compra",
    icon: <CheckCircle2 size={16} className="text-emerald-500" />,
    className: "text-emerald-500 font-bold",
  },
  aguardando: {
    label: "Aguardando Saldo",
    icon: <Trophy size={16} className="text-amber-500" />,
    className: "text-amber-500",
  },
  aguarde: {
    label: "Aguarde mais um pouco",
    icon: <AlertCircle size={16} className="text-red-500" />,
    className: "text-red-500",
  },
  concluido: {
    label: "Meta Concluída",
    icon: <PartyPopper size={16} className="text-primary" />,
    className: "text-primary",
  },
};

const formatter = (value: ValueType | undefined) => {
  if (typeof value !== "number") return "";

  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};

export const Report = () => {
  const { data } = useReportDataStore();
  const { diagnostico, cronograma } = data;

  const saldoFinal =
    cronograma[cronograma.length - 1]?.saldoAcumuladoFinal ?? 0;
  const pieData = [
    {
      id: 1,
      name: "Total dos Itens Desejados",
      value: diagnostico.totalWishlist,
      fill: PIE_COLORS[1],
    },
    {
      id: 2,
      name: "Saldo Acumulado no Final",
      value: saldoFinal,
      fill: PIE_COLORS[0],
    },
  ];

  const lineData = cronograma.map((mes) => ({
    mes: mes.mes.replace("Mês ", "M"),
    saldo: mes.saldoAcumuladoFinal,
  }));

  const MESES_PT = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const getNomeMesReal = (mesIndex: number, dataBase = new Date()): string => {
    const data = new Date(
      dataBase.getFullYear(),
      dataBase.getMonth() + (mesIndex - 1),
      1,
    );
    return `${MESES_PT[data.getMonth()]}`;
  };

  const { setStep } = useStepStore();
  const { reset } = useFormDataStore();

  const ultimoMesComCompra = [...data.cronograma]
    .reverse()
    .find((mes) => mes.compras.length > 0);

  const nomeMesConclusao = ultimoMesComCompra
    ? getNomeMesReal(data.cronograma.indexOf(ultimoMesComCompra) + 1)
    : null;

  const legenda = data.diagnostico.itensNaoPlanejados?.length
    ? "Seu saldo acumulado cresce mês a mês, mas alguns itens ainda não couberam no orçamento dos próximos meses."
    : nomeMesConclusao
      ? `Seu saldo acumulado cresce até a conclusão da sua lista, prevista para ${nomeMesConclusao}.`
      : "Seu saldo acumulado cresce mês a mês conforme o planejamento avança.";

  return (
    <div className="flex flex-col gap-2 w-full px-2 xl:px-8 py-2 xl:py-4">
      <div className="flex-1 flex items-center flex-col-reverse gap-y-4 lg:flex-row mt-0 lg:mt-2">
        <h3 className="text-2xl font-bold text-primary text-center w-full lg:pl-12">
          Resultado e cronograma
        </h3>
        <div className="flex gap-2 justify-center self-end w-fit ">
          <Button className="text-nowrap text-sm py-1">Compartilhar</Button>
          <Button
            className="lg:text-nowrap text-sm py-1 px-2"
            onClick={() => {
              reset();
              setStep(1);
            }}
          >
            Novo planejamento
          </Button>
        </div>
      </div>

      {/* Linha 1: Pizza + Cards de resumo */}
      <div className="flex gap-4 w-full items-center flex-wrap">
        <div className="flex flex-col w-full md:w-1/4 items-center">
          <p className="text-base font-semibold text-primary text-center">
            Distribuição
          </p>
          <div className="flex items-center flex-col justify-center w-30 h-30 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={0}
                  outerRadius={60}
                  paddingAngle={1}
                ></Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex gap-2 flex-1 flex-wrap w-full">
          <Card className="min-w-48 flex-1">
            <div className="flex gap-2 items-center w-full">
              <div className="flex items-center justify-center rounded-full bg-primary/80 p-1 w-12 h-12">
                <LiaPiggyBankSolid className="size-9 text-white" />
              </div>
              <div className="flex flex-col">
                <p className="font-semibold text-sm">Sobra Mensal Livre</p>
                <p className="text-sm">
                  {UseMoneyMask(diagnostico.sobraMensalInicial)}
                </p>
              </div>
            </div>
          </Card>
          <Card className="min-w-48 flex-1">
            <div className="flex gap-1 w-full items-center">
              <div className="flex items-center justify-center rounded-full bg-primary/80 p-1 w-12 h-12">
                <BsBagHeart className="size-7 text-white" />
              </div>
              <div className="flex flex-col">
                <p className="font-semibold text-sm">Itens Desejados</p>
                <p className="text-sm">
                  {UseMoneyMask(diagnostico.totalWishlist)}
                </p>
              </div>
            </div>
          </Card>
          <Card className=" w-48 flex-1">
            <div className="flex gap-1 items-center w-full">
              <div className="flex items-center justify-center rounded-full bg-primary/80 p-1 w-12 h-12">
                <LuCalendarClock className="size-7 text-white" />
              </div>
              <div className="flex flex-col">
                <p className="font-semibold text-sm">
                  Tempo Estimado de Conclusão
                </p>
                <p className="text-sm">{diagnostico.mesesParaConclusao}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Linha 2: Cards de mês + gráfico de linha */}
      <div className="flex gap-4 w-full items-stretch justify-between flex-col md:flex-row">
        <div className="flex gap-4 w-full md:max-w-1/2 items-stretch overflow-x-auto">
          {cronograma.map((mes, index) => {
            const status = getMonthStatus(cronograma, index);
            const config = STATUS_CONFIG[status];

            return (
              <Card
                key={mes.mes}
                className="flex-1 flex flex-col gap-2 2xl:gap-3 w-full  md:w-64 py-2 border border-primary/40 shadow-lg justify-baseline"
              >
                <p className="text-center bg-primary/20 px-4 py-1 rounded-md text-gray-800 font-semibold">
                  {mes.mes} - {getNomeMesReal(index + 1)}
                </p>

                <div className="flex items-center gap-1 justify-center text-sm font-medium">
                  {config.icon}
                  <span className={config.className}>{config.label}</span>
                </div>

                <div>
                  <p className="text-xs font-bold">O que comprar:</p>
                  {mes.compras.length > 0 ? (
                    mes.compras.map((compra) => (
                      <p key={compra.item} className="text-sm ">
                        {compra.item} – {UseMoneyMask(compra.valorPago)}
                      </p>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">
                      Não compre esse mês, espere o melhor momento.
                    </p>
                  )}
                </div>

                {mes.compras.length > 0 && (
                  <div>
                    <p className="text-xs font-bold">Recomendação de método:</p>
                    {mes.compras.map((compra) => (
                      <p key={compra.item} className="text-sm">
                        {compra.metodoRecomendado}
                      </p>
                    ))}
                  </div>
                )}

                <div>
                  <p className="text-xs font-bold">Impacto no mês:</p>
                  <p className="text-sm">
                    {mes.compras.length > 0
                      ? mes.compras[0].justificativa
                      : `Saldo acumulado para o próximo mês: ${UseMoneyMask(
                          mes.saldoAcumuladoFinal,
                        )}.`}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="rounded-lg p-3 w-full md:max-w-1/2 shrink-0 flex flex-col gap-5 border border-primary/40">
          <p className="text-base font-semibold text-primary text-center">
            Evolução do Saldo
          </p>

          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={formatter} />
              <Tooltip formatter={formatter} />
              <Line
                type="monotone"
                dataKey="saldo"
                stroke="#5ce1e6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <Card>
            <div className="flex items-center justify-center rounded-full bg-[#5ce1e6]/80 p-1 min-w-8 h-8">
              <BiBulb className="size-4 text-primary" />
            </div>

            <p className="text-sm text-gray-800 leading-snug">{legenda}</p>
          </Card>
        </div>
      </div>
    </div>
  );
};
