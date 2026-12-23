/** Line icons for the shop layout (24×24, 1.5 stroke). Drawn for this store, no icon library. */
const PATHS: Record<string, string> = {
  laptop: "M5 6.5h14v9H5zM3 17.5h18l-1.2 1.5H4.2z",
  desktop: "M7 3.5h10v17H7zM10 7h4M10 10h4M12 16.5v.01",
  monitor: "M3.5 5h17v11h-17zM9 20h6M12 16v4",
  chip: "M7 7h10v10H7zM10 10h4v4h-4zM9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5",
  keyboard: "M3 7h18v10H3zM6.5 10h.01M9.5 10h.01M12.5 10h.01M15.5 10h.01M18 10h.01M8 14h8",
  wifi: "M3.5 9.5a12 12 0 0 1 17 0M6.5 12.5a7.5 7.5 0 0 1 11 0M9.5 15.5a3.2 3.2 0 0 1 5 0M12 18.5h.01",
  drive: "M4 6.5h16v11H4zM4 13h16M16.5 15.3h.01M7 15.3h5",
  printer: "M7 9V3.5h10V9M5 9h14a1.5 1.5 0 0 1 1.5 1.5V16H17M7 16H3.5v-5.5A1.5 1.5 0 0 1 5 9M7 13.5h10v7H7z",
  plug: "M9 3.5v4M15 3.5v4M6.5 7.5h11v3a5.5 5.5 0 0 1-11 0zM12 16v4.5",
  home: "M4 11 12 4l8 7M6 9.5V20h12V9.5M10 20v-5h4v5",
  spray: "M9 9h6v11.5H9zM10 9V6h4v3M14 6h2.5M18.5 4.5h.01M18.5 7.5h.01M20.5 6h.01",
  search: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5 20 20",
  cart: "M3.5 4.5h2.2l2.1 10.5h10.4l1.8-7.5H7M9.5 19.5h.01M16.5 19.5h.01",
  phone: "M6.5 3.5h3l1.5 4-2 1.2a10 10 0 0 0 5.3 5.3l1.2-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 4.5 5.5a2 2 0 0 1 2-2z",
  truck: "M3 6.5h11v9H3zM14 9.5h4l3 3v3h-7M7 18.5a1.5 1.5 0 1 0 0-.01M17 18.5a1.5 1.5 0 1 0 0-.01",
  wrench: "M14.5 4a4.5 4.5 0 0 0-4.2 6.1L4 16.4 7.6 20l6.3-6.3A4.5 4.5 0 0 0 20 9.5l-2.8 2.8-3-3L17 6.5A4.5 4.5 0 0 0 14.5 4z",
  shield: "M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6zM9 12l2 2 4-4",
  return: "M8 7H4.5V3.5M4.8 7A8 8 0 1 1 4 12",
  menu: "M4 7h16M4 12h16M4 17h16",
  check: "M5 12.5l4.5 4.5L19 7.5",
  box: "M4 7.5 12 4l8 3.5v9L12 20l-8-3.5zM4 7.5l8 3.5 8-3.5M12 11v9",
};

export function Icon({ name, className = "h-5 w-5", strokeWidth = 1.5 }: { name: string; className?: string; strokeWidth?: number }) {
  const d = PATHS[name] ?? PATHS.box;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
