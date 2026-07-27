import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

export default function Grafico() {
  const options = {
    chart: {
      type: "spline",
      plotBorder: null,
      // Edit chart spacing
      spacingBottom: 0,
      spacingTop: 0,
      spacingLeft: 0,
      spacingRight: 0,
      // Explicitly tell the width and height of a chart
      width: null,
      height: 90,
      backgroundColor: "#093448",
    },
    legend: {
      enabled: false,
    },
    title: {
      text: null,
    },
    xAxis: {
      labels: {
        enabled: false,
      },
      categories: null,
      gridLineWidth: null,
      lineWidth: 0,
    },
    yAxis: {
      labels: {
        enabled: false,
      },
      title: {
        text: null,
      },
      categories: null,
      gridLineWidth: null,
      lineWidth: 0,
    },
    credits: {
      enabled: false,
    },

    series: [
      {
        name: "Jane",
        data: [
          1, 0, 4, 5, 3, 5, 9, 87, 24, 69, 58, 35, 32, 69, 54, 58, 69, 21, 36,
          66, 55, 77, 66, 55, 22, 11,
        ],
      },
      {
        name: "John",
        data: [5, 7, 3],
      },
    ],
  };

  return <HighchartsReact highcharts={Highcharts} options={options} />;
}
