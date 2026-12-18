/**
 * DoorSkill — Zeeya AI Provider Adapter Layer
 * Supports Gemini, Claude (Anthropic), and OpenAI via Vercel env vars only.
 * Keys are NEVER read from Firestore or client requests.
 */

export const SUPPORTED_PROVIDERS = ['gemini', 'claude', 'openai'];

export const DEFAULT_MODELS = {
  gemini: 'gemini-2.5-flash',
  claude: 'claude-3-5-haiku-latest',
  openai: 'gpt-4o-mini'
};

function sanitizeConfig(cfg = {}) {
  const provider = SUPPORTED_PROVIDERS.includes(cfg.provider) ? cfg.provider : 'gemini';
  const model = (typeof cfg.model === 'string' && cfg.model.trim()) ? cfg.model.trim() : DEFAULT_MODELS[provider];
  const temperature = Number.isFinite(Number(cfg.temperature))
    ? Math.min(1, Math.max(0, Number(cfg.temperature)))
    : 0.4;
  const maxTokens = Number.isFinite(Number(cfg.maxTokens))
    ? Math.min(1500, Math.max(64, Math.floor(Number(cfg.maxTokens))))
    : 500;
  return { provider, model, temperature, maxTokens };
}

export async function callProvider({
  config,
  systemPrompt,
  userPrompt,
  env = process.env,
  fetchImpl = fetch
}) {
  const { provider, model, temperature, maxTokens } = sanitizeConfig(config);

  if (provider === 'gemini') {
    const apiKey = env.GEMINI_API_KEY;
    if (!apiKey) {
      throw Object.assign(new Error('Zeeya is not configured yet (missing GEMINI_API_KEY).'), { status: 503, code: 'provider-unconfigured' });
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature,
          maxOutputTokens: maxTokens
        }
      })
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw Object.assign(new Error(`Gemini provider error (${res.status}).`), { status: 502, code: 'provider-error', detail: errBody.slice(0, 200) });
    }
    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
    if (!reply) {
      throw Object.assign(new Error('Gemini returned an empty response.'), { status: 502, code: 'empty-response' });
    }
    const um = data?.usageMetadata || {};
    return {
      reply,
      provider,
      model,
      usage: {
        inputTokens: Number(um.promptTokenCount || 0),
        outputTokens: Number(um.candidatesTokenCount || 0),
        totalTokens: Number(um.totalTokenCount || (Number(um.promptTokenCount || 0) + Number(um.candidatesTokenCount || 0)))
      }
    };
  }

  if (provider === 'claude') {
    const apiKey = env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw Object.assign(new Error('Zeeya is not configured yet (missing ANTHROPIC_API_KEY).'), { status: 503, code: 'provider-unconfigured' });
    }
    const res = await fetchImpl('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        temperature,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
      })
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw Object.assign(new Error(`Claude provider error (${res.status}).`), { status: 502, code: 'provider-error', detail: errBody.slice(0, 200) });
    }
    const data = await res.json();
    const reply = Array.isArray(data?.content)
      ? data.content.filter(b => b.type === 'text').map(b => b.text || '').join('').trim()
      : '';
    if (!reply) {
      throw Object.assign(new Error('Claude returned an empty response.'), { status: 502, code: 'empty-response' });
    }
    const um = data?.usage || {};
    const inputTokens = Number(um.input_tokens || 0);
    const outputTokens = Number(um.output_tokens || 0);
    return {
      reply,
      provider,
      model,
      usage: { inputTokens, outputTokens, totalTokens: inputTokens + outputTokens }
    };
  }

  if (provider === 'openai') {
    const apiKey = env.OPENAI_API_KEY;
    if (!apiKey) {
      throw Object.assign(new Error('Zeeya is not configured yet (missing OPENAI_API_KEY).'), { status: 503, code: 'provider-unconfigured' });
    }
    const res = await fetchImpl('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature,
        max_tokens: maxTokens,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ]
      })
    });
    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw Object.assign(new Error(`OpenAI provider error (${res.status}).`), { status: 502, code: 'provider-error', detail: errBody.slice(0, 200) });
    }
    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || '';
    if (!reply) {
      throw Object.assign(new Error('OpenAI returned an empty response.'), { status: 502, code: 'empty-response' });
    }
    const um = data?.usage || {};
    const inputTokens = Number(um.prompt_tokens || 0);
    const outputTokens = Number(um.completion_tokens || 0);
    return {
      reply,
      provider,
      model,
      usage: {
        inputTokens,
        outputTokens,
        totalTokens: Number(um.total_tokens || (inputTokens + outputTokens))
      }
    };
  }

  throw Object.assign(new Error(`Unsupported provider: ${provider}`), { status: 400, code: 'invalid-provider' });
}
