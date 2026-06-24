#!/usr/bin/env node
// Seeds a rich demo creator (profile + tiers + public/gated posts) so the app
// can be tested end-to-end against a populated storefront.
//
// Usage:
//   node scripts/seed-demo.mjs
//
// Env:
//   API_URL        defaults to the Railway production API
//   DEMO_EMAIL     defaults to demo.creator@creatora.dev
//   DEMO_PASSWORD  defaults to Creatora!2026
//
// The script is idempotent: re-running it logs in instead of re-registering,
// and skips tiers/posts that already exist (matched by name / title).

const API_URL =
  process.env.API_URL ??
  "https://creatora-api-production.up.railway.app/api";
const EMAIL = process.env.DEMO_EMAIL ?? "demo.creator@creatora.dev";
const PASSWORD = process.env.DEMO_PASSWORD ?? "Creatora!2026";

let token = null;

async function api(method, path, body) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  return { ok: res.ok, status: res.status, data };
}

async function authenticate() {
  // Try to register; if the email already exists, log in instead.
  let res = await api("POST", "/auth/register", {
    email: EMAIL,
    password: PASSWORD,
    role: "CREATOR",
  });
  if (res.status === 409) {
    console.log("• account exists → logging in");
    res = await api("POST", "/auth/login", { email: EMAIL, password: PASSWORD });
  } else if (res.ok) {
    console.log("• registered new creator account");
  }
  if (!res.ok) {
    throw new Error(`auth failed (${res.status}): ${JSON.stringify(res.data)}`);
  }
  token = res.data.accessToken;
}

async function ensureProfile() {
  const me = await api("GET", "/creators/me");
  if (me.ok) {
    console.log(`• profile already exists → /c/${me.data.slug}`);
    return me.data;
  }
  const res = await api("POST", "/creators/me", PROFILE);
  if (!res.ok) {
    throw new Error(`profile create failed: ${JSON.stringify(res.data)}`);
  }
  console.log(`• created profile → /c/${res.data.slug}`);
  return res.data;
}

async function ensureTiers() {
  const me = await api("GET", "/creators/me");
  const existing = me.data.tiers ?? [];
  const byName = new Map(existing.map((t) => [t.name, t]));
  const result = {};
  for (const tier of TIERS) {
    if (byName.has(tier.name)) {
      console.log(`• tier exists: ${tier.name}`);
      result[tier.key] = byName.get(tier.name).id;
      continue;
    }
    const res = await api("POST", "/creators/me/tiers", {
      name: tier.name,
      description: tier.description,
      priceCents: tier.priceCents,
      benefits: tier.benefits,
    });
    if (!res.ok) throw new Error(`tier ${tier.name} failed: ${JSON.stringify(res.data)}`);
    console.log(`• created tier: ${tier.name} ($${tier.priceCents / 100})`);
    result[tier.key] = res.data.id;
  }
  return result;
}

async function ensurePosts(tierIds) {
  const existing = (await api("GET", "/creators/me/posts")).data ?? [];
  const titles = new Set(existing.map((p) => p.title));
  // Create oldest-first so the feed shows the intended chronology.
  for (const post of [...POSTS].reverse()) {
    if (titles.has(post.title)) {
      console.log(`• post exists: ${post.title}`);
      continue;
    }
    const body = {
      title: post.title,
      content: post.content,
      imageUrl: post.imageUrl,
      minTierId: post.tier ? tierIds[post.tier] : undefined,
    };
    const res = await api("POST", "/creators/me/posts", body);
    if (!res.ok) throw new Error(`post "${post.title}" failed: ${JSON.stringify(res.data)}`);
    const lock = post.tier ? `🔒 ${post.tier}` : "🌐 public";
    console.log(`• created post: ${post.title}  [${lock}]`);
  }
}

// ---------------------------------------------------------------------------
// Demo content — Iris Calloway, a film photographer & visual essayist.
// ---------------------------------------------------------------------------

const PROFILE = {
  displayName: "Iris Calloway",
  bio: "Film photographer chasing low light and slow mornings. I publish field notes, full-resolution scans, and the messy contact sheets behind every frame. Shot on 35mm and medium format, developed at the kitchen sink.",
  avatarUrl:
    "https://images.unsplash.com/photo-1492633423870-43d1cd2775e7?w=400&h=400&fit=crop&crop=faces",
  socialLinks: {
    instagram: "https://instagram.com/iris.shoots.film",
    twitter: "https://x.com/iriscalloway",
    website: "https://iriscalloway.studio",
    youtube: "https://youtube.com/@iriscalloway",
  },
};

const TIERS = [
  {
    key: "darkroom",
    name: "Darkroom",
    description: "A seat in the darkroom.",
    priceCents: 600,
    benefits: [
      "Members-only field notes",
      "Early access to every new gallery",
      "A fresh desktop wallpaper each month",
    ],
  },
  {
    key: "atelier",
    name: "Atelier",
    description: "For the ones who shoot too.",
    priceCents: 1500,
    benefits: [
      "Everything in Darkroom",
      "Full-resolution scans to download",
      "My Lightroom & developing recipes",
      "A quarterly print mailed to your door",
    ],
  },
  {
    key: "patron",
    name: "Patron",
    description: "Keep the lights on in the studio.",
    priceCents: 4000,
    benefits: [
      "Everything in Atelier",
      "Your name in the credits of every zine",
      "A 1:1 portfolio review each season",
      "First dibs on original silver prints",
    ],
  },
];

// Ordered newest-first (as a viewer would read the feed).
const POSTS = [
  {
    title: "Reader Q&A: starting film on a budget",
    tier: null,
    imageUrl:
      "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1400&q=80",
    content:
      "The question I get most: \"What camera should I buy?\" Honest answer — almost none of it matters. Find a working 35mm body with a 50mm lens for under $80, buy three rolls of HP5, and shoot all of them this week.\n\nThe gear is not the bottleneck. Light is. Attention is. The thing that improves your photographs is shooting more of them and looking hard at why the good ones worked. Everything else is shopping.",
  },
  {
    title: "Behind the zine: the full edit + the rejects",
    tier: "patron",
    imageUrl:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1400&q=80",
    content:
      "Every issue of the zine starts as ~300 frames and gets cut to 24. Here is the whole pile — including the near-misses, the double exposures I almost kept, and the one frame the printer talked me out of.\n\nPatrons: your name goes on the colophon of this issue. Thank you for keeping the studio lights on.",
  },
  {
    title: "My exact recipe for HP5 pushed to 1600",
    tier: "atelier",
    imageUrl:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400&q=80",
    content:
      "HP5 is a different film at 1600. Grain gets loud, contrast climbs, and the shadows go properly dramatic — exactly what I want for blue-hour streets.\n\nDeveloper: Ilford DD-X, 1+4. Time: 13m at 20°C. Agitate the first 30s, then 10s every minute. Stop bath 30s, fix 5m. The full scan-and-curve settings are in the attached notes — copy them straight into Lightroom.",
  },
  {
    title: "Desktop wallpaper — June: the valley at first light",
    tier: "darkroom",
    imageUrl:
      "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1400&q=80",
    content:
      "This month's wallpaper for Darkroom members and up. Shot on Portra 400, medium format, around 5:40am while the fog was still sitting in the valley.\n\nDownload links for 5K, ultrawide, and phone are below. Enjoy the quiet.",
  },
  {
    title: "Full-res scans: The Lake Series (8 frames)",
    tier: "atelier",
    imageUrl:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400&q=80",
    content:
      "Eight frames from a still morning at the lake, scanned at full resolution and lightly dust-spotted — nothing else touched. Shot on Portra 160 with a yellow filter to hold the sky.\n\nAtelier members can download the originals below. Print them big; they hold up.",
  },
  {
    title: "Field note #14: chasing fog before sunrise",
    tier: "darkroom",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400&q=80",
    content:
      "Set an alarm for 4:30, drove an hour in the dark, and stood in a wet field hoping the fog would do something. It did. The trick with fog is to expose for the highlights and let the trees fall away into nothing.\n\nField note: metering off fog will fool your camera into underexposing by a stop or two. Open up. Let it glow.",
  },
  {
    title: "The gear I actually carry (it's less than you think)",
    tier: null,
    imageUrl:
      "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=1400&q=80",
    content:
      "One body, one 50mm, a light meter app on my phone, and as much film as fits in a jacket pocket. That's the whole kit for 90% of what I shoot.\n\nThe medium-format camera comes out for landscapes and the days I want to slow all the way down. But if you're starting: one camera, one lens, a year. You'll learn more than any gear bag would teach you.",
  },
  {
    title: "Golden hour at Cape Lookout",
    tier: null,
    imageUrl:
      "https://images.unsplash.com/photo-1503264116251-35a269479413?w=1400&q=80",
    content:
      "A free gallery to say hello. Twelve minutes of light, six frames, one of them keeps me up at night wondering how I got that lucky.\n\nThis is the kind of work I make. If it's your thing, the members' feed goes a lot deeper — scans, recipes, and the notes behind every frame.",
  },
  {
    title: "Why I still shoot film in 2026",
    tier: null,
    imageUrl:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1400&q=80",
    content:
      "Because 36 frames make you patient. Because you can't chimp the back of the camera and second-guess yourself into nothing. Because the wait between the shutter and the scan is the last truly slow thing I do.\n\nThis is my storefront. Public posts like this one are for everyone. The deeper work — full scans, developing recipes, the contact sheets — lives behind the tiers. Pick a seat in the darkroom and come along.",
  },
];

async function main() {
  console.log(`Seeding demo creator against ${API_URL}\n`);
  await authenticate();
  await ensureProfile();
  const tierIds = await ensureTiers();
  await ensurePosts(tierIds);

  const me = await api("GET", "/creators/me");
  console.log("\n✅ Done.");
  console.log("────────────────────────────────────────");
  console.log(`Login:      ${EMAIL}`);
  console.log(`Password:   ${PASSWORD}`);
  console.log(`Storefront: https://creatora-one.vercel.app/c/${me.data.slug}`);
  console.log(`Dashboard:  https://creatora-one.vercel.app/dashboard`);
  console.log("────────────────────────────────────────");
}

main().catch((err) => {
  console.error("\n✗ Seed failed:", err.message);
  process.exit(1);
});
