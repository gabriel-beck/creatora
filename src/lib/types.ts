// Shapes returned by the creatora-api (see that repo's README for the contract).

export type Role = "CREATOR" | "SUBSCRIBER";

export interface Tier {
  id: string;
  name: string;
  description: string | null;
  priceCents: number;
  benefits: string[];
  active: boolean;
}

export interface CreatorPublic {
  id: string;
  slug: string;
  displayName: string;
  bio: string | null;
  avatarUrl: string | null;
  socialLinks: Record<string, string>;
  tiers: Tier[];
  postCount: number;
}

export interface PostView {
  id: string;
  title: string;
  imageUrl: string | null;
  createdAt: string;
  minTierPrice: number;
  locked: boolean;
  content: string | null;
  teaser: string | null;
}

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
}

// Owner-facing shapes (authenticated creator).
export interface OwnPost {
  id: string;
  title: string;
  content: string;
  imageUrl: string | null;
  minTierPrice: number;
  createdAt: string;
  // Sent back as an optimistic-concurrency token when editing (see PATCH /posts).
  updatedAt: string;
}

export interface OwnTier {
  id: string;
  name: string;
  description: string | null;
  priceCents: number;
  benefits: string[];
  active: boolean;
}

export interface OwnProfile {
  id: string;
  slug: string;
  displayName: string;
  bio: string | null;
  avatarUrl: string | null;
  socialLinks: Record<string, string>;
  tiers: OwnTier[];
}

export interface MySubscription {
  id: string;
  status: "INCOMPLETE" | "TRIALING" | "ACTIVE" | "PAST_DUE" | "CANCELED";
  currentPeriodEnd: string | null;
  createdAt: string;
  tier: { id: string; name: string; priceCents: number };
  creator: { slug: string; displayName: string; avatarUrl: string | null };
}

export interface DashboardOverview {
  revenue: {
    currentCents: number;
    previousCents: number;
    currency: string;
    changePct: number;
  };
  subscribers: {
    activeTotal: number;
    byTier: { tierId: string; name: string; priceCents: number; count: number }[];
  };
  churn: { canceledThisMonth: number; activeStartOfMonth: number; rate: number };
  posts: { thisMonth: number };
}
