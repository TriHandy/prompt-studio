export async function onRequestPost(context) {
  const { request } = context;
  const data = await request.json();
  
  // GANTI URL DI BAWAH DENGAN URL WEB APP DARI GOOGLE APPS SCRIPT ANDA
  const googleScriptUrl = "URL_WEB_APP_ANDA_DI_SINI";

  const response = await fetch(googleScriptUrl, {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' },
    redirect: 'manual' // <--- TAMBAHKAN BARIS INI
  });

  // Cek apakah Google mengembalikan response sukses atau redirect
  if (response.status === 200 || response.status === 302) {
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } else {
    return new Response(JSON.stringify({ success: false, error: 'Gagal terhubung ke Google' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
