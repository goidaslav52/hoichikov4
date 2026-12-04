// Рассылка push-уведомлений hoichikov4.org.
// База вызывает функцию с {id} нового уведомления. Ключи VAPID функция создаёт сама при первом запуске
// и хранит в таблице push_config (доступна только сервисной роли).
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

const CORS = {
  "Access-Control-Allow-Origin": "https://hoichikov4.org",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...CORS, "Content-Type": "application/json" } });

async function vapidKeys() {
  const { data } = await sb.from("push_config").select("public_key, private_key").eq("id", 1).maybeSingle();
  if (data?.public_key && data?.private_key) return data;
  const k = webpush.generateVAPIDKeys();
  await sb.from("push_config").upsert({ id: 1, public_key: k.publicKey, private_key: k.privateKey });
  const { data: saved } = await sb.from("push_config").select("public_key, private_key").eq("id", 1).single();
  return saved!;
}

const TITLES: Record<string, string> = {
  reply: "Новый ответ",
  comment: "Новый комментарий",
  mention: "Вас упомянули",
  votes: "Ваше сообщение оценили",
  suggestion: "Правка в вики",
  message: "Новое сообщение",
  voice: "Голосовой чат",
  chat: "Чаты",
  topic: "Новое в обсуждении",
};
// Уведомления о чате заменяют предыдущее того же чата, а не копятся пачкой
const CHAT_KINDS = new Set(["message", "voice"]);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const keys = await vapidKeys();
    const body = await req.json().catch(() => ({}));
    const id = Number(body?.id);
    if (!id) return json({ ready: true }); // вызов без id — только подготовить ключи

    // Забираем уведомление ровно один раз
    const { data: n } = await sb.from("notifications")
      .update({ pushed_at: new Date().toISOString() })
      .eq("id", id).is("pushed_at", null)
      .select("id, username, kind, text, url").maybeSingle();
    if (!n) return json({ skipped: true });

    const { data: subs } = await sb.from("push_subscriptions").select("endpoint, p256dh, auth").eq("username", n.username);
    if (!subs?.length) return json({ sent: 0 });

    webpush.setVapidDetails("mailto:GOIDA52@hoichikov4.org", keys.public_key, keys.private_key);
    const payload = JSON.stringify({
      title: TITLES[n.kind] ?? "hoichikov4.org",
      body: n.text,
      url: n.url || "/",
      tag: CHAT_KINDS.has(n.kind) && n.url ? n.kind + ":" + n.url : "n" + n.id,
      kind: n.kind,
    });
    // Приглашение в голосовой через 10 минут уже не нужно
    const ttl = n.kind === "voice" ? 600 : 86400;
    let sent = 0;
    await Promise.all(subs.map(async (s) => {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: ttl });
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
      }
    }));
    return json({ sent });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
