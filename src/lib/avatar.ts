export const AVATAR_VIEW_BOX = { x: 3, y: 5, width: 26, height: 27 };

// Los trazos sin color usan el tono claro del tema.
export const AVATAR_PATHS: readonly { fill?: string; d: string }[] = [
  {
    d: "M16 5h5v1h-5zM12 6h5v1h-5zM20 6h1v1h-1zM10 7h3v1h-3zM20 7h3v1h-3zM9 8h2v1h-2zM22 8h2v1h-2zM9 9h1v1h-1zM23 9h1v1h-1zM8 10h2v1h-2zM23 10h3v1h-3zM8 11h1v1h-1zM25 11h1v1h-1zM8 12h1v1h-1zM17 12h1v1h-1zM23 12h3v1h-3zM8 13h1v1h-1zM12 13h2v1h-2zM16 13h2v1h-2zM23 13h1v1h-1zM8 14h1v1h-1zM11 14h8v1h-8zM23 14h1v1h-1zM8 15h1v1h-1zM11 15h1v1h-1zM14 15h4v1h-4zM23 15h1v1h-1zM7 16h2v1h-2zM11 16h9v1h-9zM23 16h2v1h-2zM7 17h1v1h-1zM9 17h4v1h-4zM14 17h4v1h-4zM19 17h1v1h-1zM24 17h1v1h-1zM7 18h1v1h-1zM9 18h1v1h-1zM11 18h2v1h-2zM14 18h4v1h-4zM19 18h1v1h-1zM24 18h1v1h-1zM7 19h2v1h-2zM11 19h4v1h-4zM16 19h4v1h-4zM23 19h2v1h-2zM8 20h2v1h-2zM11 20h4v1h-4zM17 20h3v1h-3zM22 20h2v1h-2zM9 21h1v1h-1zM11 21h2v1h-2zM14 21h4v1h-4zM19 21h1v1h-1zM22 21h1v1h-1zM9 22h2v1h-2zM12 22h2v1h-2zM18 22h1v1h-1zM21 22h2v1h-2zM10 23h2v1h-2zM13 23h5v1h-5zM20 23h2v1h-2zM11 24h1v1h-1zM14 24h3v1h-3zM20 24h1v1h-1zM11 25h1v1h-1zM20 25h1v1h-1zM11 26h1v1h-1zM20 26h1v1h-1zM7 27h5v1h-5zM13 27h4v1h-4zM20 27h5v1h-5zM5 28h3v1h-3zM13 28h4v1h-4zM24 28h3v1h-3zM4 29h2v1h-2zM14 29h4v1h-4zM26 29h2v1h-2zM3 30h2v1h-2zM27 30h2v1h-2zM3 31h1v1h-1zM28 31h1v1h-1z",
  },
  {
    fill: "#1c1917",
    d: "M17 6h3v1h-3zM13 7h7v1h-7zM11 8h11v1h-11zM10 9h2v1h-2zM15 9h4v1h-4zM20 9h3v1h-3zM10 10h10v1h-10zM21 10h2v1h-2zM9 11h2v1h-2zM12 11h13v1h-13zM9 12h8v1h-8zM18 12h5v1h-5zM9 13h3v1h-3zM14 13h2v1h-2zM18 13h2v1h-2zM21 13h2v1h-2zM9 14h2v1h-2zM19 14h1v1h-1zM21 14h2v1h-2zM9 15h2v1h-2zM12 15h2v1h-2zM18 15h2v1h-2zM21 15h2v1h-2zM9 16h2v1h-2zM21 16h2v1h-2zM8 17h1v1h-1zM13 17h1v1h-1zM18 17h1v1h-1zM23 17h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM18 18h1v1h-1zM21 18h1v1h-1zM23 18h1v1h-1zM9 19h2v1h-2zM21 19h2v1h-2zM10 20h1v1h-1zM21 20h1v1h-1zM10 21h1v1h-1zM13 21h1v1h-1zM18 21h1v1h-1zM21 21h1v1h-1zM11 22h1v1h-1zM14 22h4v1h-4zM20 22h1v1h-1zM12 23h1v1h-1zM19 23h1v1h-1zM12 24h2v1h-2zM18 24h2v1h-2zM12 25h8v1h-8zM12 26h1v1h-1zM19 26h1v1h-1zM12 27h1v1h-1zM19 27h1v1h-1zM8 28h5v1h-5zM19 28h2v1h-2zM6 29h8v1h-8zM18 29h3v1h-3zM5 30h16v1h-16zM4 31h17v1h-17z",
  },
  {
    fill: "#57534e",
    d: "M12 9h3v1h-3zM19 9h1v1h-1zM20 10h1v1h-1zM11 11h1v1h-1z",
  },
  {
    fill: "#d6d3d1",
    d: "M20 13h1v1h-1zM20 14h1v1h-1zM20 15h1v1h-1zM20 16h1v1h-1zM20 17h3v1h-3zM20 18h1v1h-1zM22 18h1v1h-1zM20 19h1v1h-1zM20 20h1v1h-1zM20 21h1v1h-1zM19 22h1v1h-1zM18 23h1v1h-1zM17 24h1v1h-1zM13 26h6v1h-6zM17 27h2v1h-2zM17 28h2v1h-2z",
  },
  {
    fill: "#a8a29e",
    d: "M15 19h1v1h-1zM15 20h2v1h-2z",
  },
  {
    fill: "#3a3633",
    d: "M21 28h3v1h-3zM21 29h5v1h-5zM21 30h6v1h-6zM21 31h7v1h-7z",
  },
];
