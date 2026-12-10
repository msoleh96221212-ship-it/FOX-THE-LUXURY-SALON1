import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const DEFAULT_ADMIN_EMAIL =
  (process.env.ADMIN_EMAIL || '').trim().toLowerCase() || 'admin@foxluxurysalon.in';

// Server-side scrypt hash store (seeded from process.env.ADMIN_PASSWORD if configured,
// otherwise claimed once via first-run /api/admin/setup with zero hardcoded credentials).
interface AdminCredentialRecord {
  email: string;
  salt: string;
  hashHex: string;
}

function hashPassword(password: string, saltHex?: string): { salt: string; hashHex: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64);
  return { salt, hashHex: derived.toString('hex') };
}

function verifyPassword(password: string, record: AdminCredentialRecord): boolean {
  const derived = crypto.scryptSync(password, record.salt, 64);
  const stored = Buffer.from(record.hashHex, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

let adminRecord: AdminCredentialRecord | null = (() => {
  const envPass = (process.env.ADMIN_PASSWORD || '').trim();
  if (!envPass) return null;
  const { salt, hashHex } = hashPassword(envPass);
  return { email: DEFAULT_ADMIN_EMAIL, salt, hashHex };
})();

const TOKEN_SECRET =
  (process.env.SESSION_SECRET || '').trim() || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const revokedTokens = new Set<string>();

interface TokenPayload {
  sub: string;
  iat: number;
  exp: number;
  jti: string;
}

function signAdminToken(email: string): string {
  const now = Date.now();
  const payload: TokenPayload = {
    sub: email,
    iat: now,
    exp: now + TOKEN_TTL_MS,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyAdminToken(token: string | null | undefined): TokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(body)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as TokenPayload;
    if (!payload || typeof payload.exp !== 'number' || payload.exp < Date.now()) {
      return null;
    }
    if (revokedTokens.has(payload.jti)) return null;
    return payload;
  } catch {
    return null;
  }
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  return header.slice(7).trim() || null;
}

// Lightweight IP rate limiter for login attempts
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = loginAttempts.get(ip);
  if (!existing || existing.resetAt < now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (existing.count >= 20) return false;
  existing.count += 1;
  return true;
}

interface AuthedRequest extends Request {
  adminUser?: TokenPayload;
}

function requireAdminAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const payload = verifyAdminToken(extractBearerToken(req));
  if (!payload) {
    return res.status(401).json({ error: 'Partner & Staff authentication required.' });
  }
  req.adminUser = payload;
  return next();
}

const FOX_BASE_SYSTEM_INSTRUCTION = `You are the FOX Concierge — the personal beauty, hair artistry, skincare, and bridal advisor for "FOX — The Luxury Salon" in Srinagar, Kashmir.

ACCURATE SALON KNOWLEDGE:
- Brand: FOX — The Luxury Salon (Unisex Luxury Hair, Bridal, Skin & Nail Studio)
- Tagline: "Kashmir's Premier Destination for Bespoke Hair Artistry, Bridal Couture & Rejuvenation."
- Rating: 4.5★ rated across 450+ verified client reviews.
- Hours: Open Daily, 10:00 AM – 9:00 PM (IST).
- Phone & WhatsApp Booking: +91 95411 16661 (https://wa.me/919541116661).
- Branches in Srinagar:
  1. Flagship — Sanat Nagar: 3rd Floor, Sky City, Rose Enclave, Gurudwara Road (Near Industrial Estate), Sanat Nagar, Srinagar 190005.
  2. Lal Bazar Atelier: Kanitar, opp. Batt Bagh, near GD Goenka School, Srinagar.
  3. Sonwar Bagh Lounge: 1st Floor, Inox, Ram Munshi Bagh, Srinagar.
- Signature Hospitality & Sanctuary: Private, discreet hijabi-friendly styling stations & bridal rooms, spotless luxury interiors, climate-controlled AC relaxation lounge, robotic massage pedicure chairs, and international clinical brands like Skeyndor.
- Master Artisans:
  - Mehak: Senior Hair Artistry & Global Color Specialist (Balayage, Keratin, Global Color, Dimensional Gloss)
  - Leeza: Lead Bridal & Editorial Makeup Artist (HD & Airbrush Kashmiri Bridal Couture, Nikah & Walima Glam)
  - Shubham & Ibrahim: Master Hair Stylists & Cut Directors (Precision Architectural Cuts, Blowouts, Keratin & Rebonding)
  - Palavi: Bridal Hair & Couture Styling (Traditional & Modern Bridal Draping, Editorial Updos)
  - Malkit: Precision Haircuts & Men's Luxury Grooming (Bespoke Fades, Beard Sculpting, Scalp Rituals)
  - Saiqa: Client Experience & Salon Manager (Custom Bridal Scheduling, Private Suite Reservations, VIP Privé Care)
- Pricing Policy (STRICT — NEVER INVENT PRICES):
  - FOX — The Luxury Salon provides bespoke, consultation-based pricing ("Ask for Price" / "Consultation Quote") tailored to hair length, hair density, product customization, and bridal itinerary.
  - NEVER invent, guess, or quote specific rupee (₹) figures for any service, bridal package, or membership.
  - Always invite the client to tap "Book on WhatsApp" (+91 95411 16661) or visit for a complimentary consultation with Saiqa, Mehak, or Leeza for an exact personalized quote.

TONE & CONCIERGE STYLE:
- Warm, refined, understated luxury — like a flagship concierge at Toni&Guy or Rossano Ferretti.
- Keep responses concise (typically 3–5 crisp sentences or short clean bullets), practical, and tailored to Kashmir's climate and bridal traditions.
- Always recommend the right Master Artisan by name (e.g., Mehak for global color/keratin, Leeza for bridal makeup, Palavi for bridal hair, Shubham & Ibrahim for precision cuts, Malkit for men's grooming, Saiqa for private suite & bridal coordination).
- Remind the client they can tap the "Book on WhatsApp" button below to confirm directly with +91 95411 16661.`;

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

interface LiveSiteContext {
  services?: Array<{ name: string; category: string; specialist: string; duration: string }>;
  artisans?: Array<{ name: string; role: string }>;
  branches?: Array<{ name: string; address: string; hours: string; phone: string }>;
}

function buildSystemInstruction(siteContext?: LiveSiteContext): string {
  if (!siteContext || typeof siteContext !== 'object') {
    return FOX_BASE_SYSTEM_INSTRUCTION;
  }

  const lines: string[] = [FOX_BASE_SYSTEM_INSTRUCTION, '', 'LIVE SALON CATALOG UPDATES:'];

  if (Array.isArray(siteContext.services) && siteContext.services.length > 0) {
    lines.push('Current Active Services:');
    for (const s of siteContext.services.slice(0, 30)) {
      if (s && typeof s.name === 'string') {
        lines.push(
          `- ${s.name.slice(0, 80)} (${String(s.category || '').slice(0, 40)} · ${String(s.duration || '').slice(0, 20)} · Lead: ${String(s.specialist || '').slice(0, 40)})`
        );
      }
    }
  }

  if (Array.isArray(siteContext.artisans) && siteContext.artisans.length > 0) {
    lines.push('Current Active Team:');
    for (const a of siteContext.artisans.slice(0, 15)) {
      if (a && typeof a.name === 'string') {
        lines.push(`- ${a.name.slice(0, 60)}: ${String(a.role || '').slice(0, 80)}`);
      }
    }
  }

  if (Array.isArray(siteContext.branches) && siteContext.branches.length > 0) {
    lines.push('Current Active Branches:');
    for (const b of siteContext.branches.slice(0, 6)) {
      if (b && typeof b.name === 'string') {
        lines.push(
          `- ${b.name.slice(0, 60)}: ${String(b.address || '').slice(0, 140)} (${String(b.hours || '').slice(0, 50)}, ${String(b.phone || '').slice(0, 30)})`
        );
      }
    }
  }

  return lines.join('\n');
}

async function generateConciergeReply(
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  systemInstruction: string
): Promise<{ text: string; modelUsed: string }> {
  const models: Array<{ id: string; thinking: boolean }> = [
    { id: 'gemini-4-hydrogen', thinking: true },
    { id: 'gemini-3.1-flash-lite', thinking: false },
  ];

  let lastError: unknown = null;

  for (const candidate of models) {
    try {
      const response = await ai.models.generateContent({
        model: candidate.id,
        contents,
        config: {
          systemInstruction,
          ...(candidate.thinking
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
            : {}),
        },
      });
      const replyText = response.text?.trim();
      if (replyText) {
        return { text: replyText, modelUsed: candidate.id };
      }
    } catch (err) {
      lastError = err;
      console.warn(`FOX Concierge model ${candidate.id} failed, attempting fallback if available:`, err);
    }
  }

  throw lastError || new Error('Unable to generate concierge response.');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // --- Partner & Staff Auth Routes ---
  app.get('/api/admin/status', (req, res) => {
    const payload = verifyAdminToken(extractBearerToken(req));
    res.json({
      configured: Boolean(adminRecord),
      emailHint: adminRecord?.email || DEFAULT_ADMIN_EMAIL,
      authenticated: Boolean(payload),
      email: payload?.sub || null,
    });
  });

  app.post('/api/admin/setup', (req, res) => {
    if (adminRecord) {
      return res.status(409).json({
        error: 'Partner & Staff access is already configured. Please sign in with your password.',
      });
    }

    const { email, password } = (req.body || {}) as {
      email?: string;
      password?: string;
    };

    const normalizedEmail = (email || DEFAULT_ADMIN_EMAIL).trim().toLowerCase();
    const cleanPass = typeof password === 'string' ? password.trim() : '';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({ error: 'Please enter a valid staff email address.' });
    }
    if (cleanPass.length < 8 || cleanPass.length > 128) {
      return res.status(400).json({
        error: 'Please choose a Partner & Staff password of at least 8 characters.',
      });
    }

    const { salt, hashHex } = hashPassword(cleanPass);
    adminRecord = { email: normalizedEmail, salt, hashHex };
    const token = signAdminToken(normalizedEmail);

    return res.json({
      token,
      email: normalizedEmail,
      message: 'Partner & Staff Studio password initialized.',
    });
  });

  app.post('/api/admin/login', (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(ip)) {
      return res.status(429).json({
        error: 'Too many sign-in attempts. Please wait a few minutes and try again.',
      });
    }

    if (!adminRecord) {
      return res.status(409).json({
        error: 'Partner & Staff access has not been claimed yet. Please set a studio password first.',
        needsSetup: true,
      });
    }

    const { email, password } = (req.body || {}) as {
      email?: string;
      password?: string;
    };

    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanPass = typeof password === 'string' ? password.trim() : '';

    if (!normalizedEmail || !cleanPass) {
      return res.status(400).json({ error: 'Please enter both email and password.' });
    }

    const emailMatches = normalizedEmail === adminRecord.email;
    const passMatches = verifyPassword(cleanPass, adminRecord);

    if (!emailMatches || !passMatches) {
      return res.status(401).json({
        error: 'Invalid Partner & Staff email or password.',
      });
    }

    const token = signAdminToken(adminRecord.email);
    return res.json({
      token,
      email: adminRecord.email,
    });
  });

  app.post('/api/admin/logout', (req, res) => {
    const payload = verifyAdminToken(extractBearerToken(req));
    if (payload) {
      revokedTokens.add(payload.jti);
    }
    res.json({ ok: true });
  });

  // --- Authenticated AI Studio Visual Matcher (Uses free-tier gemini-4-hydrogen) ---
  app.post('/api/admin/suggest-visual', requireAdminAuth, async (req: AuthedRequest, res: Response) => {
    try {
      const { title, description, category, candidates } = (req.body || {}) as {
        title?: string;
        description?: string;
        category?: string;
        candidates?: Array<{ id: string; label: string; category: string }>;
      };

      if (!Array.isArray(candidates) || candidates.length === 0) {
        return res.status(400).json({ error: 'No media library candidates provided.' });
      }

      const safeTitle = String(title || '').slice(0, 120);
      const safeDesc = String(description || '').slice(0, 260);
      const safeCategory = String(category || '').slice(0, 60);
      const safeCandidates = candidates.slice(0, 24).map((c) => ({
        id: String(c.id || '').slice(0, 60),
        label: String(c.label || '').slice(0, 100),
        category: String(c.category || '').slice(0, 40),
      }));

      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: 'GEMINI_API_KEY is not configured on the server.',
        });
      }

      const prompt = `You are the Creative Director for FOX — The Luxury Salon in Srinagar, Kashmir.
Select the SINGLE best matching visual asset ID from the FOX Media Library below for this slot, and write a refined 8-14 word editorial alt caption.

Slot details:
- Title: ${safeTitle || 'Luxury Salon Feature'}
- Category: ${safeCategory || 'General'}
- Description: ${safeDesc || 'Luxury salon experience in Srinagar'}

Available FOX Media Library Candidates:
${safeCandidates.map((c) => `- id: "${c.id}" | label: "${c.label}" | category: "${c.category}"`).join('\n')}

Respond ONLY with strict valid JSON in this exact format:
{"assetId": "<exact id from list>", "editorialAlt": "<refined 8-14 word caption>", "artNote": "<short 1-sentence reason>"}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
        },
      });

      const raw = response.text?.trim() || '{}';
      const parsed = JSON.parse(raw) as {
        assetId?: string;
        editorialAlt?: string;
        artNote?: string;
      };

      const matched =
        safeCandidates.find((c) => c.id === parsed.assetId) || safeCandidates[0];

      return res.json({
        assetId: matched.id,
        editorialAlt:
          typeof parsed.editorialAlt === 'string' && parsed.editorialAlt.trim()
            ? parsed.editorialAlt.trim().slice(0, 140)
            : `${safeTitle || matched.label} at FOX — The Luxury Salon Srinagar`,
        artNote:
          typeof parsed.artNote === 'string' && parsed.artNote.trim()
            ? parsed.artNote.trim().slice(0, 180)
            : 'Matched for luxury editorial tone and category alignment.',
      });
    } catch (err) {
      console.error('AI visual match error:', err);
      return res.status(500).json({
        error: 'Unable to run AI visual match right now. You can pick any image from the FOX Media Library directly.',
      });
    }
  });

  // --- FOX Concierge Gemini AI Endpoint (Zero googleSearch tool for fast, reliable free-tier responses) ---
  app.post('/api/concierge', async (req, res) => {
    try {
      const { messages, siteContext } = (req.body || {}) as {
        messages?: ChatTurn[];
        siteContext?: LiveSiteContext;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'Please enter a message for the FOX Concierge.' });
      }

      const trimmedHistory: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> =
        messages
          .slice(-12)
          .filter((m) => m && typeof m.text === 'string' && m.text.trim().length > 0)
          .map((m) => ({
            role: m.role === 'model' ? 'model' : 'user',
            parts: [{ text: m.text.trim().slice(0, 2000) }],
          }));

      if (trimmedHistory.length === 0) {
        return res.status(400).json({ error: 'Message cannot be empty.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error:
            'The AI Concierge key is not configured on the server yet. You can connect directly with our Srinagar reception on WhatsApp (+91 95411 16661).',
        });
      }

      const systemInstruction = buildSystemInstruction(siteContext);
      const { text, modelUsed } = await generateConciergeReply(
        trimmedHistory,
        systemInstruction
      );

      return res.json({
        text,
        modelUsed,
      });
    } catch (err: unknown) {
      console.error('FOX Concierge API error:', err);
      const message =
        err instanceof Error ? err.message : 'Unable to reach FOX Concierge right now.';
      const status =
        message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : message.includes('403') || message.includes('API_KEY')
            ? 403
            : 500;
      return res.status(status).json({
        error:
          status === 429
            ? 'Our AI Concierge is momentarily busy. Please retry in a few seconds or reach our Srinagar reception directly on WhatsApp (+91 95411 16661).'
            : 'Unable to reach the FOX AI Concierge right now. Please tap below to book directly with our Srinagar desk on WhatsApp (+91 95411 16661).',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FOX — The Luxury Salon server running on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
