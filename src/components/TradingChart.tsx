import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    TradingView: any;
  }
}

interface TradingChartProps {
  pair: string;
}

export const TradingChart = ({ pair }: TradingChartProps) => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      if (container.current && window.TradingView) {
        new window.TradingView.widget({
          autosize: true,
          symbol: pair.replace('/', ''),
          interval: "1",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "en",
          toolbar_bg: "#f1f3f6",
          enable_publishing: false,
          hide_top_toolbar: true,
          hide_legend: true,
          save_image: false,
          container_id: container.current.id,
          backgroundColor: "rgba(15, 23, 42, 0)",
          gridColor: "rgba(255, 255, 255, 0.05)",
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [pair]);

  return (
    <div className="h-[350px] w-full relative">
      <div id={`tradingview_${Math.random().toString(36).substring(7)}`} ref={container} className="h-full w-full" />
    </div>
  );
};
