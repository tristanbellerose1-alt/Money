"use client";

import { useState } from "react";
import { rValue, percent } from "@/lib/journal/stats";

const cream = "#E6D6C3";
const creamDim = "#C9B8A5";
const amber = "#E0742D";
const gain = "#7dbe8a";
const loss = "#e06b62";

function scoreColor(score: number) {
  if (score >= 0.8) return gain;
  if (score >= 0.55) return "#e0c15a";
  return loss;
}

export function Dial({ score }: { score: number }) {
  const radius = 78;
  const cx = 110;
  const cy = 104;
  const circumference = 2 * Math.PI * radius;
  const visible = circumference * 0.72;
  const clamped = Math.max(0, Math.min(1, score));
  const ticks = Array.from({ length: 13 }, (_, index) => index / 12);
  const arc = scoreColor(clamped);

  return (
    <svg viewBox="0 0 220 196" className="mx-auto h-52 w-full max-w-[16rem]" role="img" aria-label="Cadran du trading score">
      {ticks.map((tick) => {
        const angle = (140 + tick * 259) * (Math.PI / 180);
        const inner = tick % 3 === 0 ? radius - 16 : radius - 11;
        return (
          <line
            key={tick}
            x1={cx + Math.cos(angle) * inner}
            y1={cy + Math.sin(angle) * inner}
            x2={cx + Math.cos(angle) * (radius + 8)}
            y2={cy + Math.sin(angle) * (radius + 8)}
            stroke={tick % 3 === 0 ? amber : "rgba(230,214,195,0.35)"}
            strokeWidth={tick % 3 === 0 ? 2 : 1}
          />
        );
      })}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="rgba(230,214,195,0.16)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${visible} ${circumference}`}
        transform={`rotate(140 ${cx} ${cy})`}
      />
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={arc}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${visible * clamped} ${circumference}`}
        transform={`rotate(140 ${cx} ${cy})`}
        style={{ filter: `drop-shadow(0 0 8px ${arc})` }}
      />
      <text x={cx} y={cy - 2} textAnchor="middle" fill={arc} fontSize="42" fontWeight="300">
        {Math.round(clamped * 100)}
      </text>
      <text x={cx} y={cy + 18} textAnchor="middle" fill={creamDim} fontSize="10" letterSpacing="2">
        SCORE
      </text>
    </svg>
  );
}

export function PerformanceChart({
  points,
}: {
  points: Array<{ label: string; value: number; cumulative: number }>;
}) {
  const [active, setActive] = useState<number | null>(null);
  if (points.length < 2) {
    return <p className="py-16 text-center text-sm text-[#C9B8A5]">Pas assez de séances pour tracer la courbe.</p>;
  }
  const width = 1280;
  const height = 300;
  const padL = 48;
  const padR = 8;
  const lineTop = 16;
  const lineBottom = 176;
  const barTop = 214;
  const barBottom = 262;
  const innerW = width - padL - padR;
  const snap = (value: number) => Math.round(value * 10) / 10;
  const cumulative = points.map((point) => point.cumulative);
  const cumMin = Math.min(0, ...cumulative);
  const cumMax = Math.max(0, ...cumulative);
  const cumSpan = cumMax - cumMin || 1;
  const valuePeak = Math.max(1, ...points.map((point) => Math.abs(point.value)));
  const x = (index: number) => snap(padL + ((index + 0.5) / points.length) * innerW);
  const yCum = (value: number) => snap(lineTop + (1 - (value - cumMin) / cumSpan) * (lineBottom - lineTop));
  const slot = innerW / points.length;
  const barWidth = snap(Math.max(2, slot * 0.42));
  const line = points.map((point, index) => `${x(index)},${yCum(point.cumulative)}`).join(" ");
  const area = `${x(0)},${yCum(0)} ${line} ${x(points.length - 1)},${yCum(0)}`;
  const step = Math.max(1, Math.ceil(points.length / 8));
  const ticks = [cumMax, (cumMax + cumMin) / 2, cumMin].filter(
    (value, index, list) => list.findIndex((item) => Math.round(item) === Math.round(value)) === index,
  );
  const barZero = (barTop + barBottom) / 2;
  const barSpan = (barBottom - barTop) / 2 - 6;
  const index = active != null && active < points.length ? active : null;
  const hovered = index == null ? null : points[index];
  const hoverX = hovered ? (x(index) / width) * 100 : 0;
  const hoverY = hovered ? (yCum(hovered.cumulative) / height) * 100 : 0;
  const tooltipShift = hoverX < 14 ? "0%" : hoverX > 86 ? "-100%" : "-50%";
  const tooltipBelow = hoverY < 32;

  function locate(clientX: number, bounds: DOMRect) {
    const vx = ((clientX - bounds.left) / bounds.width) * width;
    if (vx < padL || vx > width - padR) {
      setActive(null);
      return;
    }
    const index = Math.min(points.length - 1, Math.max(0, Math.floor(((vx - padL) / innerW) * points.length)));
    setActive((current) => (current === index ? current : index));
  }

  return (
    <div className="relative mt-2">
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block w-full cursor-crosshair"
      style={{ aspectRatio: `${width} / ${height}` }}
      role="img"
      aria-label="R cumulatif et R par séance"
      onPointerMove={(event) => locate(event.clientX, event.currentTarget.getBoundingClientRect())}
      onPointerLeave={() => setActive(null)}
    >
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={padL} x2={width - padR} y1={yCum(tick)} y2={yCum(tick)} stroke="rgba(230,214,195,0.08)" />
          <text x={padL - 10} y={yCum(tick) + 4} textAnchor="end" fill={creamDim} fontSize="11">
            {axisNumber(tick)}
          </text>
        </g>
      ))}
      <polygon points={area} fill={amber} fillOpacity="0.08" />
      <polyline points={line} fill="none" stroke={amber} strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" />
      <text x={padL} y={barTop - 12} fill={creamDim} fontSize="11" letterSpacing="1.8">
        SÉANCE
      </text>
      <line x1={padL} x2={width - padR} y1={barZero} y2={barZero} stroke="rgba(230,214,195,0.18)" />
      {points.map((point, pointIndex) => {
        const extent = snap((Math.abs(point.value) / valuePeak) * barSpan);
        const y = point.value >= 0 ? snap(barZero - extent) : snap(barZero);
        return (
          <rect
            key={`${point.label}-${pointIndex}`}
            x={snap(x(pointIndex) - barWidth / 2)}
            y={y}
            width={barWidth}
            height={point.value === 0 ? 0 : Math.max(extent, 2)}
            fill={point.value < 0 ? loss : gain}
            fillOpacity={index === pointIndex ? 1 : index == null ? 0.55 : 0.28}
          />
        );
      })}
      {points.map((point, index) =>
        index % step === 0 || index === points.length - 1 ? (
          <text key={point.label} x={x(index)} y={height - 8} textAnchor="middle" fill={creamDim} fontSize="11">
            {point.label}
          </text>
        ) : null,
      )}
      {hovered && index != null ? (
        <g pointerEvents="none">
          <line
            x1={x(index)}
            x2={x(index)}
            y1={lineTop}
            y2={barBottom}
            stroke="rgba(230,214,195,0.45)"
            strokeDasharray="2 3"
          />
          <circle cx={x(index)} cy={yCum(hovered.cumulative)} r="5.5" fill="#161A22" stroke={amber} strokeWidth="1.75" />
          <circle cx={x(index)} cy={yCum(hovered.cumulative)} r="2.2" fill={amber} />
        </g>
      ) : null}
    </svg>
    {hovered ? (
      <div
        className="pointer-events-none absolute z-10 min-w-[10.5rem] border border-[#E6D6C3]/15 border-t-[#E0742D] bg-[#161A22]/95 px-3 py-2 backdrop-blur-sm"
        style={{
          left: `${hoverX}%`,
          top: `${hoverY}%`,
          transform: `translate(${tooltipShift}, ${tooltipBelow ? "14px" : "calc(-100% - 12px)"})`,
        }}
      >
        <p className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">{hovered.label}</p>
        <p className="mt-1.5 flex items-baseline justify-between gap-5 text-sm">
          <span className="text-[10px] tracking-[0.14em] text-[#C9B8A5] uppercase">Séance</span>
          <span className={`tabular-nums ${hovered.value < 0 ? "tone-loss" : hovered.value > 0 ? "tone-gain" : "tone-caution"}`}>{rValue(hovered.value)}</span>
        </p>
        <p className="mt-0.5 flex items-baseline justify-between gap-5 text-sm">
          <span className="text-[10px] tracking-[0.14em] text-[#C9B8A5] uppercase">Cumulé</span>
          <span className="tabular-nums text-[#E0742D]">{rValue(hovered.cumulative)}</span>
        </p>
      </div>
    ) : null}
    </div>
  );
}

function axisNumber(value: number) {
  const rounded = Math.round(value);
  return `${rounded < 0 ? "−" : ""}${Math.abs(rounded)}`;
}

export type PeriodPoint = {
  label: string;
  tick: string;
  value: number;
  trades: number;
  winRate: number | null;
  expectancy: number | null;
  cushion: number | null;
};

export function PeriodChart({ points }: { points: PeriodPoint[] }) {
  const [active, setActive] = useState<number | null>(null);
  const width = 1280;
  const height = 240;
  const padL = 48;
  const padR = 16;
  const plotTop = 28;
  const plotBottom = 188;
  const innerW = width - padL - padR;
  const snap = (value: number) => Math.round(value * 10) / 10;
  const min = Math.min(0, ...points.map((point) => point.value));
  const max = Math.max(1, ...points.map((point) => point.value));
  const span = max - min || 1;
  const y = (value: number) => snap(plotTop + (1 - (value - min) / span) * (plotBottom - plotTop));
  const slot = innerW / Math.max(points.length, 1);
  const barWidth = snap(Math.min(48, Math.max(8, slot * 0.28)));
  const x = (index: number) => snap(padL + (index + 0.5) * slot);
  const zero = y(0);
  const ticks = [max, min < 0 ? (max + min) / 2 : max / 2, min].filter(
    (value, index, list) => list.findIndex((item) => Math.round(item) === Math.round(value)) === index,
  );
  const index = active != null && active < points.length ? active : null;
  const hovered = index == null ? null : points[index];
  const hoverX = index == null ? 0 : (x(index) / width) * 100;
  const barTop = hovered ? y(Math.max(hovered.value, 0)) : 0;
  const hoverY = Math.min((barTop / height) * 100, 62);
  const tooltipShift = hoverX > 72 ? "calc(-100% - 36px)" : "36px";

  function locate(clientX: number, bounds: DOMRect) {
    const vx = ((clientX - bounds.left) / bounds.width) * width;
    if (vx < padL || vx > width - padR) {
      setActive(null);
      return;
    }
    const next = Math.min(points.length - 1, Math.max(0, Math.floor(((vx - padL) / innerW) * points.length)));
    setActive((current) => (current === next ? current : next));
  }

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full cursor-crosshair"
        style={{ aspectRatio: `${width} / ${height}` }}
        role="img"
        aria-label="Résultat en R par période"
        onPointerMove={(event) => locate(event.clientX, event.currentTarget.getBoundingClientRect())}
        onPointerLeave={() => setActive(null)}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={padL} x2={width - padR} y1={y(tick)} y2={y(tick)} stroke="rgba(230,214,195,0.08)" />
            <text x={padL - 10} y={y(tick) + 4} textAnchor="end" fill={creamDim} fontSize="11">
              {axisNumber(tick)}
            </text>
          </g>
        ))}
        <line x1={padL} x2={width - padR} y1={zero} y2={zero} stroke="rgba(230,214,195,0.22)" />
        {points.map((point, pointIndex) => {
          const top = point.value >= 0 ? y(point.value) : zero;
          const barHeight = point.trades && point.value !== 0 ? Math.max(snap(Math.abs(y(point.value) - zero)), 2) : 0;
          const selected = index === pointIndex;
          return (
            <g key={point.label}>
              <rect
                x={snap(x(pointIndex) - barWidth / 2)}
                y={top}
                width={barWidth}
                height={barHeight}
                fill={point.value < 0 ? loss : point.value > 0 ? gain : "rgba(224,193,90,0.7)"}
                fillOpacity={selected ? 1 : index == null ? 0.8 : 0.28}
              />
              {point.trades ? (
                <text
                  x={x(pointIndex)}
                  y={point.value < 0 ? y(point.value) + 14 : y(point.value) - 8}
                  textAnchor="middle"
                  fill={point.value < 0 ? loss : point.value > 0 ? gain : "#e0c15a"}
                  fontSize="11"
                >
                  {axisNumber(point.value)}
                </text>
              ) : null}
              <text
                x={x(pointIndex)}
                y={height - 14}
                textAnchor="middle"
                fill={point.trades ? creamDim : "rgba(201,184,165,0.35)"}
                fontSize="11"
              >
                {point.tick}
              </text>
            </g>
          );
        })}
        {hovered && index != null ? (
          <line
            x1={x(index)}
            x2={x(index)}
            y1={plotTop}
            y2={plotBottom}
            stroke="rgba(230,214,195,0.45)"
            strokeDasharray="2 3"
            pointerEvents="none"
          />
        ) : null}
      </svg>
      {hovered ? (
        <div
          className="pointer-events-none absolute z-10 min-w-[11rem] border border-[#E6D6C3]/15 border-t-[#E0742D] bg-[#161A22]/95 px-3 py-2 backdrop-blur-sm"
          style={{
            left: `${hoverX}%`,
            top: `${hoverY}%`,
            transform: `translate(${tooltipShift}, 0)`,
          }}
        >
          <p className="text-[11px] tracking-[0.16em] text-[#C9B8A5] uppercase">{hovered.label}</p>
          {hovered.trades ? (
            <div className="mt-1.5 space-y-0.5 text-sm">
              <Tip label="R" value={rValue(hovered.value, 0)} tone={hovered.value < 0 ? "tone-loss" : hovered.value > 0 ? "tone-gain" : "tone-caution"} />
              <Tip label="Trades" value={String(hovered.trades)} />
              <Tip label="Win rate" value={hovered.winRate == null ? "—" : percent(hovered.winRate)} />
              <Tip label="Espérance" value={hovered.expectancy == null ? "—" : rValue(hovered.expectancy)} tone={hovered.expectancy == null ? "text-[#C9B8A5]" : hovered.expectancy < 0 ? "tone-loss" : hovered.expectancy > 0 ? "tone-gain" : "tone-caution"} />
              {hovered.cushion == null ? null : <Tip label="Coussin" value={rValue(hovered.cushion, 1)} tone={hovered.cushion < 0 ? "tone-loss" : hovered.cushion > 0 ? "tone-gain" : "tone-caution"} />}
            </div>
          ) : (
            <p className="mt-1.5 text-sm text-[#C9B8A5]">Aucun trade</p>
          )}
        </div>
      ) : null}
    </div>
  );
}

function Tip({ label, value, tone = "text-[#E6D6C3]" }: { label: string; value: string; tone?: string }) {
  return (
    <p className="flex items-baseline justify-between gap-5">
      <span className="text-[10px] tracking-[0.14em] text-[#C9B8A5] uppercase">{label}</span>
      <span className={`tabular-nums ${tone}`}>{value}</span>
    </p>
  );
}
