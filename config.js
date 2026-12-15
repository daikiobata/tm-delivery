// 画面から呼ぶ API の場所（Supabase の Edge Function）
// このパソコンで開いたときは手元の Supabase、それ以外は本番を使う
window.TM_CONFIG = {
  apiUrl: ["localhost", "127.0.0.1"].includes(location.hostname)
    ? "http://127.0.0.1:55321/functions/v1/api"
    : "https://uzchiwchbnqrkvkiyjep.supabase.co/functions/v1/api",
};
