export function GET() {
  const body = "google-site-verification: googlef311532fde72dba8.html";
  return new Response(body, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}