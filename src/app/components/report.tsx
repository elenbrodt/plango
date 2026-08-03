import {
  PieChart,
  Pie,
  Cell,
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

export interface PlanejamentoResponse {
  diagnostico: Diagnostico;
  cronograma: MesCronograma[];
}

const PIE_COLORS = ["#22d3ee", "#ec4899", "#a855f7"]; // teal, pink, purple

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
    icon: <CheckCircle2 size={16} className="text-green-600" />,
    className: "text-green-600",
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
    { name: "Total dos Itens Desejados", value: diagnostico.totalWishlist },
    { name: "Saldo Acumulado no Final", value: saldoFinal },
  ];

  const lineData = cronograma.map((mes) => ({
    mes: mes.mes.replace("Mês ", "M"),
    saldo: mes.saldoAcumuladoFinal,
  }));

  return (
    <div className="flex flex-col gap-6 w-full">
      <h3 className="text-2xl font-bold text-primary text-center">
        Resultado e cronograma
      </h3>

      {/* Linha 1: Pizza + Cards de resumo */}
      <div className="flex gap-4 w-full items-stretch">
        <div className="flex items-center justify-center bg-slate-50 rounded-lg p-2 w-40 h-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={30}
                outerRadius={60}
                paddingAngle={2}
              >
                {pieData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={PIE_COLORS[index % PIE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={formatter} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <Card className="flex-1">
          <p className="font-semibold">Sobra Mensal Livre</p>
          <p className="text-lg">
            {UseMoneyMask(diagnostico.sobraMensalInicial)}
          </p>
        </Card>
        <Card className="flex-1">
          <p className="font-semibold">Total dos Itens Desejados</p>
          <p className="text-lg">{UseMoneyMask(diagnostico.totalWishlist)}</p>
        </Card>
        <Card className="flex-1">
          <p className="font-semibold">Tempo Estimado de Conclusão</p>
          <p className="text-lg">{diagnostico.mesesParaConclusao}</p>
        </Card>
      </div>

      {/* Linha 2: Cards de mês + gráfico de linha */}
      <div className="flex gap-4 w-full items-stretch">
        {cronograma.map((mes, index) => {
          const status = getMonthStatus(cronograma, index);
          const config = STATUS_CONFIG[status];

          return (
            <Card key={mes.mes} className="flex-1 flex flex-col gap-3">
              <p className="font-semibold text-center">{mes.mes}</p>

              <div className="flex items-center gap-1 justify-center text-sm font-medium">
                {config.icon}
                <span className={config.className}>{config.label}</span>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-600">
                  O que comprar:
                </p>
                {mes.compras.length > 0 ? (
                  mes.compras.map((compra) => (
                    <p key={compra.item} className="text-sm">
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
                  <p className="text-xs font-semibold text-gray-600">
                    Recomendação de método:
                  </p>
                  {mes.compras.map((compra) => (
                    <p key={compra.item} className="text-sm">
                      {compra.metodoRecomendado}
                    </p>
                  ))}
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-gray-600">
                  Impacto no mês:
                </p>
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

        <div className="bg-slate-50 rounded-lg p-2 w-64 shrink-0">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={formatter} />
              <Line
                type="monotone"
                dataKey="saldo"
                stroke="#22d3ee"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
