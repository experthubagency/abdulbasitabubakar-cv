export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0B0D0F"/><path d="M32 8 8 56h9l5-10h20l5 10h9L32 8Zm0 17 6 13H26l6-13Z" fill="#C8A45D"/></svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
