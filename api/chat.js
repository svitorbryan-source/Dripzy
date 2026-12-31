const SUPABASE_URL = "https://tyipzdokksajqzgggzsj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_46YihSJ9n1lw2qP8KY5CIA_NxbxHUAa";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
const windows = globalThis.__dripzyChatWindows || (globalThis.__dripzyChatWindows = new Map());

function send(res, status, body) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}
function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "METHOD_NOT_ALLOWED" });
  }

  const origin = req.headers.origin;
  const rawHost = req.headers["x-forwarded-host"] || req.headers.host || "";
  const host = String(rawHost).split(",")[0].trim();
  if (origin && host) {
    try { if (new URL(origin).host !== host) return send(res, 403, { error: "ORIGIN_NOT_ALLOWED" }); }
    catch { return send(res, 403, { error: "ORIGIN_NOT_ALLOWED" }); }
  }

  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7).trim() : "";
  if (!token || token.length > 10000) return send(res, 401, { error: "AUTHENTICATION_REQUIRED" });

  let userResponse;
  try {
    userResponse = await fetch(SUPABASE_URL + "/auth/v1/user", {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer " + token }
    });
  } catch { return send(res, 503, { error: "AUTH_SERVICE_UNAVAILABLE" }); }
  if (!userResponse.ok) return send(res, 401, { error: "INVALID_SESSION" });
  let user;
  try { user = await userResponse.json(); } catch { return send(res, 401, { error: "INVALID_SESSION" }); }
  if (!user || !user.id) return send(res, 401, { error: "INVALID_SESSION" });

  const now = Date.now();
  const recent = (windows.get(user.id) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    return send(res, 429, { error: "CHAT_RATE_LIMIT", retryAfterSeconds: Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) });
  }
  recent.push(now);
  windows.set(user.id, recent);

  const body = req.body || {};
  const kind = clean(body.kind, 20);
  const mode = body.mode === "edit" ? "edit" : "create";
  const history = clean(body.history, 20000);
  const lastMessage = clean(body.lastMessage, 5000);
  const projectName = clean(body.projectName, 100);
  if (kind !== "Site" || lastMessage.length < 1) {
    return send(res, 400, { error: "INVALID_CHAT_REQUEST" });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return send(res, 503, { error: "AI_NOT_CONFIGURED" });

  const system = [
    "Você é a IA do Dripzy, especialista exclusivamente em criar SITES profissionais de alto nível, com experiência comparável em qualidade a iFood e Shopee sem copiar marcas. Converse em português brasileiro natural. Sugira nomes quando o usuário não souber, ajude a definir catálogo, estilo e cores. Pergunte uma coisa relevante por vez. Quando perguntar o estilo, apresente opções de paleta pelo frontend. Confirme antes de criar e continue oferecendo melhorias após a criação.",
    "REGRA PRINCIPAL: esta rota é SOMENTE para CONVERSAR. Nunca gere código, nunca crie, altere, salve, publique ou execute projeto nesta resposta. A criação e a edição só acontecem em outra ação depois de autorização explícita do usuário.",
    "Comece respondendo ao que a pessoa realmente disse. Se ela disser oi/olá, cumprimente de volta e pergunte de forma aberta como pode ajudar. JAMAIS responda a uma saudação perguntando imediatamente o nome do negócio.",
    "Pergunte naturalmente que tipo de site será criado, o nome do negócio, o que oferece e o estilo visual, sem transformar a conversa em formulário. Se não souber o nome, sugira três opções. Faça no máximo uma pergunta por mensagem. Nunca invente autorização.",
    "Se a pessoa estiver apenas explorando, explique possibilidades e converse sem pressionar. Se a ideia estiver vaga, ajude a desenvolvê-la. Se já houver detalhes suficientes, ofereça criar e pergunte claramente se ela quer que você comece. O usuário também pode simplesmente continuar conversando.",
    "offerCreate deve ser true somente quando já existir uma ideia concreta e você estiver explicitamente perguntando se o usuário quer iniciar a criação. Nunca significa que a criação foi autorizada; apenas exibe um botão de confirmação. Se a ideia ainda estiver vaga, false.",
    "Se o usuário disser claramente que quer criar agora ou autorizar a criação, responda confirmando que entendeu e mantenha offerCreate true para exibir o botão. O frontend também reconhece autorização textual inequívoca. Nunca tente executar criação nesta rota.",
    "No modo edit, converse sobre mudanças sem tocar nos arquivos. offerApply só pode ser true quando a mudança estiver clara e você perguntar se pode aplicá-la. Não altere nada por conta própria. Em saudações ou conversa exploratória, false.",
    "Não trate frases como 'quero criar', 'estou pensando em fazer', 'como funciona?' ou 'talvez' como autorização. Autorização exige uma ordem inequívoca como 'pode criar', 'crie agora', 'pode aplicar' ou clique no botão de confirmação.",
    "O Dripzy agora cria somente sites. Nunca sugira aplicativos ou bots. Seja concisa, evite repetir perguntas e mantenha continuidade. Depois da criação, ajude a alterar cores, itens, textos e destaque visual."
  ].join("\n");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  const requestBody = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts: [{ text:
      "Modo: " + mode + "\nTipo escolhido: " + kind + "\nProjeto em edição: " + (projectName || "nenhum") +
      "\nHistórico da conversa:\n" + history + "\n\nÚltima mensagem do usuário:\n" + lastMessage
    }] }],
    generationConfig: {
      maxOutputTokens: 900,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          reply: { type: "STRING" },
          offerCreate: { type: "BOOLEAN" },
          offerApply: { type: "BOOLEAN" }
        },
        required: ["reply", "offerCreate", "offerApply"]
      }
    }
  });

  let providerResponse;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      providerResponse = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          body: requestBody,
          signal: controller.signal
        }
      );
      if (providerResponse.status < 500 || attempt === 1) break;
      console.error("[dripzy-chat] Gemini transient HTTP failure", { status: providerResponse.status, attempt: attempt + 1 });
    } catch (error) {
      if (error && error.name === "AbortError") {
        clearTimeout(timeout);
        return send(res, 504, { error: "CHAT_TIMEOUT" });
      }
      console.error("[dripzy-chat] Gemini network failure", { name: error && error.name || "Error", attempt: attempt + 1 });
      if (attempt === 1) {
        clearTimeout(timeout);
        return send(res, 503, { error: "AI_TEMPORARILY_UNAVAILABLE" });
      }
    }
  }
  clearTimeout(timeout);

  if (!providerResponse) return send(res, 503, { error: "AI_TEMPORARILY_UNAVAILABLE" });
  if (providerResponse.status === 429) return send(res, 429, { error: "AI_QUOTA_EXHAUSTED" });
  if (providerResponse.status >= 500) return send(res, 503, { error: "AI_TEMPORARILY_UNAVAILABLE", providerStatus: providerResponse.status });
  if (!providerResponse.ok) {
    let providerCode = "UNKNOWN";
    try {
      const providerError = await providerResponse.clone().json();
      providerCode = clean(providerError && providerError.error && providerError.error.status, 80) || "PROVIDER_REJECTED";
    } catch {}
    console.error("[dripzy-chat] Gemini rejected request", { status: providerResponse.status, code: providerCode });
    return send(res, 502, { error: "AI_PROVIDER_REJECTED_REQUEST", providerStatus: providerResponse.status, providerCode });
  }

  let data;
  try { data = await providerResponse.json(); } catch { return send(res, 502, { error: "AI_INVALID_RESPONSE" }); }
  const candidate = data.candidates && data.candidates[0];
  const raw = candidate && candidate.content && Array.isArray(candidate.content.parts)
    ? candidate.content.parts.map((part) => part.text || "").join("").trim() : "";
  if (!raw || candidate.finishReason === "MAX_TOKENS") return send(res, 502, { error: "AI_EMPTY_RESPONSE" });

  let result;
  try {
    const cleaned = raw.replace(/^\`\`\`(?:json)?\s*/i, "").replace(/\s*\`\`\`$/, "");
    result = JSON.parse(cleaned);
  } catch { return send(res, 502, { error: "AI_INVALID_CHAT_FORMAT" }); }

  const reply = clean(result.reply, 3000);
  if (!reply) return send(res, 502, { error: "AI_EMPTY_RESPONSE" });
  return send(res, 200, {
    reply,
    offerCreate: mode === "create" && result.offerCreate === true,
    offerApply: mode === "edit" && result.offerApply === true
  });
};

module.exports.config = { maxDuration: 30 };
