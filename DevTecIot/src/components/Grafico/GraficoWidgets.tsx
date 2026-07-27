import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useEffect, useState } from "react";
import { dadosGrafico } from "../../utils/dadosGrafico";

interface GraficoTema {
  titulo: string;
  linha: string;
  preenchimentoSuperior: string;
  preenchimentoInferior: string;
  fundo?: string;
}

interface Props {
  tema: GraficoTema;
  dados?: { x: number; y: number }[];
}

export default function GraficoWidget({ tema, dados = [] }: Props) {
  // Converte os dados recebidos para o formato do Highcharts
  const data: [number, number][] = dados.map((item) => [item.x, item.y])

  const options: Highcharts.Options = {
    chart: {
      type: "area",
      backgroundColor: tema.fundo ?? "transparent",
      height: "35%",
      width: null,
      spacing: [0, 0, 0, 0],
    },
    time: {
      timezone: "America/Sao_Paulo",
    },

    title: {
      text: undefined,
    },

    credits: {
      enabled: false,
    },

    exporting: {
      enabled: false,
    },

    legend: {
      enabled: false,
    },

    xAxis: {
      type: "datetime",

      lineColor: "rgba(255,255,255,.12)",
      lineWidth: 1,

      tickColor: "rgba(255,255,255,.15)",
      tickWidth: 1,

      gridLineColor: "rgba(255,255,255,.05)",
      gridLineWidth: 1,

      labels: {
        style: {
          color: "#94A3B8",
          fontSize: "11px",
        },
        format: "{value:%H:%M}"
      },
    },

    yAxis: {
      title: {
        text: undefined,
      },

      lineColor: "rgba(255,255,255,.12)",
      lineWidth: 1,

      tickColor: "rgba(255,255,255,.15)",
      tickWidth: 1,

      gridLineColor: "rgba(255,255,255,.08)",
      gridLineWidth: 1,

      labels: {
        style: {
          color: "#94A3B8",
          fontSize: "11px",
        },
      },
    },

    tooltip: {
      backgroundColor: "#111827",
      borderColor: tema.linha,
      borderRadius: 8,

      style: {
        color: "#FFFFFF",
      },

      xDateFormat: "%d/%m/%Y %H:%M:%S",
    },

    plotOptions: {
      area: {
        lineWidth: 2,
        color: tema.linha,

        marker: {
          enabled: false,
        },

        fillColor: {
          linearGradient: {
            x1: 0,
            y1: 0,
            x2: 0,
            y2: 1,
          },

          stops: [
            [0, tema.preenchimentoSuperior],
            [1, tema.preenchimentoInferior],
          ],
        },

        states: {
          hover: {
            lineWidth: 2,
          },
        },
      },
    },

    series: [
      {
        type: "area",
        name: tema.titulo,
        data: data,
      },
    ],
  };

  return (
    <HighchartsReact
      highcharts={Highcharts}
      options={options}
      // immutable={true}
    />
  );
}
