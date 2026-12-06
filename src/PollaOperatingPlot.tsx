import { useEffect, useRef } from "react";
import { init, use, type ComposeOption, type EChartsType } from "echarts/core";
import { LineChart, type LineSeriesOption } from "echarts/charts";
import { GridComponent, TooltipComponent, type GridComponentOption, type TooltipComponentOption } from "echarts/components";
import { LabelLayout } from "echarts/features";
import { SVGRenderer } from "echarts/renderers";

use([LineChart, GridComponent, TooltipComponent, LabelLayout, SVGRenderer]);

type Period = { name: string; revenue: number; cost: number };
export type OperatingPlotProps = { periods: readonly Period[]; showBoth: boolean };
type ChartOption = ComposeOption<LineSeriesOption | GridComponentOption | TooltipComponentOption>;

const ink = "#0b142b";
const costInk = "#60728f";
const amount = (value: number) => "R$ " + value.toLocaleString("pt-BR") + " mil";

function draw(chart: EChartsType, { periods, showBoth }: OperatingPlotProps, reduceMotion: boolean) {
  const compact = chart.getWidth() < 430;
  function line(name: string, values: number[], color: string, dashed = false): LineSeriesOption {
    return {
      name,
      type: "line",
      data: values,
      showSymbol: true,
      symbol: dashed ? "diamond" : "circle",
      symbolSize: 6,
      lineStyle: { color, width: 2, type: dashed ? "dashed" : "solid" },
      itemStyle: { color },
      endLabel: {
        show: true,
        color,
        fontSize: 11,
        formatter: ({ value }) => compact ? String(value) : name + "  " + amount(Number(value)),
      },
      labelLayout: { moveOverlap: "shiftY" },
    };
  }
  const options: ChartOption = {
    animation: !reduceMotion,
    animationDuration: 800,
    animationDurationUpdate: 220,
    textStyle: { fontFamily: "Polla Inter, Arial, sans-serif" },
    grid: { top: 13, bottom: 25, left: 28, right: compact ? 29 : 125 },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: periods.map(period => period.name),
      axisLine: { lineStyle: { color: "#cbd1dc" } },
      axisTick: { show: false },
      axisLabel: { color: "#596477", fontSize: 11 },
    },
    yAxis: {
      type: "value",
      min: 0,
      max: showBoth ? 50 : 10,
      splitNumber: 5,
      axisLabel: { color: "#596477", fontSize: 11 },
      splitLine: { lineStyle: { color: "#e2e6ee" } },
    },
    tooltip: {
      trigger: "axis",
      confine: true,
      valueFormatter: value => amount(Number(value)),
    },
    series: showBoth
      ? [
        line("Receita", periods.map(period => period.revenue), ink),
        line("Custos", periods.map(period => period.cost), costInk, true),
      ]
      : [line("Diferença", periods.map(period => period.revenue - period.cost), ink)],
  };
  chart.setOption(options, { replaceMerge: ["series"] });
}

export default function PollaOperatingPlot({ periods, showBoth }: OperatingPlotProps) {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<EChartsType | null>(null);
  const motion = useRef<MediaQueryList | null>(null);

  useEffect(() => {
    const target = host.current;
    if (!target) return;
    const chart = init(target, undefined, { renderer: "svg" });
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    instance.current = chart;
    motion.current = preference;
    const updateMotion = () => chart.setOption({ animation: !preference.matches });
    preference.addEventListener("change", updateMotion);
    return () => {
      preference.removeEventListener("change", updateMotion);
      chart.dispose();
      instance.current = null;
      motion.current = null;
    };
  }, []);

  useEffect(() => {
    const target = host.current;
    const chart = instance.current;
    if (!target || !chart) return;
    const render = () => draw(chart, { periods, showBoth }, motion.current?.matches ?? false);
    render();
    let width = chart.getWidth();
    const resize = new ResizeObserver(() => {
      chart.resize();
      const nextWidth = chart.getWidth();
      if ((width < 430) !== (nextWidth < 430)) render();
      width = nextWidth;
    });
    resize.observe(target);
    return () => resize.disconnect();
  }, [periods, showBoth]);

  return <div className="pc-chart-plot" ref={host} aria-hidden="true" />;
}
