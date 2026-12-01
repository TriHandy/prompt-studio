export async function onRequestPost(context) {
  const { request } = context;
  const data = await request.json();
  
  // GANTI URL DI BAWAH DENGAN URL WEB APP DARI GOOGLE APPS SCRIPT ANDA
  const googleScriptUrl = "https://script.google.com/macros/s/AKfycbwvQLVmrUHHp9LGVHGgnxBH3DItMvyeke91YvE0fajVr8nJmBU9cPLUlLDkSoF_FPSo/exec";

  const response = await fetch(googleScriptUrl, {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' }
  });

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
}