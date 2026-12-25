export interface User {
  id: number;
  role: 'client' | 'artisan' | 'admin';
  account_status: 'active' | 'suspended';
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  profile_complete?: boolean;
  auth_provider?: string;
  is_online?: boolean;
  presence_label?: string;
  last_seen_at?: string | null;
  created_at?: string;
  requests_count?: number;
  reviews_count?: number;
  artisan_profile?: {
    id: number;
    display_name: string;
    verification_status: string;
  } | null;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Paginated<T> {
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  is_active?: boolean;
}

export interface Service {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  category?: Category | null;
}

export interface PublicArtisan {
  id: number;
  display_name: string;
  photo_url: string | null;
  description: string | null;
  years_of_experience: number | null;
  specialties: string[] | null;
  contact_phone: string | null;
  can_contact: boolean;
  is_verified: boolean;
  is_premium?: boolean;
  certified_reviews?: boolean;
  plan_name?: string | null;
  is_online?: boolean;
  presence_label?: string;
  last_seen_at?: string | null;
  rating_average: string | number;
  reviews_count: number;
  category: Category | null;
  primary_location: { id: number; city: string; district: string | null; is_primary: boolean } | null;
  services?: { id: number; is_active: boolean; service: Service }[];
  locations?: { id: number; city: string; district: string | null; is_primary: boolean }[];
  achievements?: ArtisanAchievement[];
  reviews?: PublicArtisanReview[];
}

export interface PublicServiceRequest {
  id: number;
  title: string;
  description: string;
  city: string;
  district: string | null;
  preferred_date: string | null;
  created_at: string;
  visibility?: 'direct' | 'open';
  is_open?: boolean;
  photo_urls: string[];
  service?: Service | null;
}

export interface PublicArtisanReview {
  id: number;
  rating: number;
  comment: string | null;
  created_at: string;
  author_name?: string | null;
}

export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled';
export type RequestModerationStatus = 'pending' | 'approved' | 'rejected';

export interface ClientServiceRequest {
  id: number;
  status: RequestStatus;
  moderation_status?: RequestModerationStatus;
  moderation_rejection_reason?: string | null;
  moderated_at?: string | null;
  premium_exclusive_until?: string | null;
  is_premium_exclusive?: boolean;
  premium_priority?: boolean;
  visibility?: 'direct' | 'open';
  is_open?: boolean;
  can_express_interest?: boolean;
  title: string;
  description: string;
  city: string;
  district: string | null;
  preferred_date: string | null;
  preferred_time: string | null;
  photo_urls: string[];
  has_voice?: boolean;
  unread_messages_count?: number;
  rejection_reason: string | null;
  cancellation_reason: string | null;
  accepted_at: string | null;
  rejected_at: string | null;
  completed_at: string | null;
  cancelled_at: string | null;
  created_at: string;
  can_leave_review?: boolean;
  client_name_snapshot?: string | null;
  client_phone_snapshot?: string | null;
  client_email_snapshot?: string | null;
  service?: Service | null;
  artisan_profile?: {
    id: number;
    display_name: string;
    photo_url?: string | null;
    contact_phone?: string | null;
    verification_status?: string;
    is_online?: boolean;
    presence_label?: string;
    last_seen_at?: string | null;
  } | null;
  events?: {
    id: number;
    event_type?: string;
    event_label?: string;
    type?: string;
    comment?: string | null;
    created_at: string;
    actor?: { id: number; first_name: string; last_name: string; role: string } | null;
  }[];
  review?: ClientReview | null;
}

export interface ArtisanProfile {
  id: number;
  display_name: string;
  photo_url: string | null;
  cip_photo_url?: string | null;
  description: string | null;
  years_of_experience: number | null;
  specialties: string[] | null;
  contact_phone: string | null;
  verification_status: string;
  rejection_reason: string | null;
  verified_at: string | null;
  rating_average: string | number;
  reviews_count: number;
  category: Category | null;
  services: ArtisanServiceOffer[];
  locations: { id: number; city: string; district: string | null; is_primary: boolean }[];
  completeness: {
    has_category: boolean;
    has_active_service: boolean;
    has_primary_location: boolean;
    has_full_photo?: boolean;
    has_cip_photo?: boolean;
    is_ready_for_validation: boolean;
  };
}

export interface ArtisanLocation {
  id: number;
  city: string;
  district: string | null;
  is_primary: boolean;
}

export interface ArtisanAchievement {
  id: number;
  title: string;
  description: string | null;
  image_url: string;
  completed_on: string | null;
  publication_status: string;
  service?: Service | null;
}

export interface PlanLimits {
  max_services: number | null;
  max_locations: number | null;
  max_achievements: number | null;
  max_requests_per_month: number | null;
  priority_listing: boolean;
  verified_badge: boolean;
  permanent_visibility: boolean;
  certified_reviews: boolean;
}

export interface PlanUsageBucket {
  used: number;
  max: number | null;
}

export interface PlanUsage {
  services: PlanUsageBucket;
  locations: PlanUsageBucket;
  achievements: PlanUsageBucket;
  requests_month: PlanUsageBucket;
}

export interface SubscriptionPlan {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price_amount: number;
  compare_at_amount?: number | null;
  currency: string;
  display_currency?: string;
  duration_days: number;
  features: string[] | null;
  limits?: PlanLimits | null;
  is_free?: boolean;
  is_active: boolean;
  sort_order?: number;
}

export interface ArtisanSubscription {
  id: number;
  status: string;
  starts_at: string;
  ends_at: string;
  cancelled_at: string | null;
  plan?: SubscriptionPlan | null;
  artisan?: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
  } | null;
}

export interface AdminArtisan {
  id: number;
  display_name: string;
  photo_url: string | null;
  cip_photo_url?: string | null;
  description: string | null;
  years_of_experience: number | null;
  specialties: string[] | null;
  contact_phone: string | null;
  verification_status: string;
  rejection_reason: string | null;
  verified_at: string | null;
  rating_average: string | number;
  reviews_count: number;
  created_at?: string;
  user?: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string | null;
    account_status: string;
    is_online?: boolean;
    presence_label?: string;
    last_seen_at?: string | null;
  } | null;
  category: Category | null;
  services?: ArtisanServiceOffer[];
  locations?: { id: number; city: string; district: string | null; is_primary: boolean }[];
  achievements?: ArtisanAchievement[];
  completeness: {
    has_category: boolean;
    has_active_service: boolean;
    has_primary_location: boolean;
    has_full_photo?: boolean;
    has_cip_photo?: boolean;
    is_ready_for_validation: boolean;
  };
}

export interface PlatformSetting {
  key: string;
  value: unknown;
  raw_value: string | null;
  type: string;
  group: string;
  description: string | null;
  updated_at: string | null;
}

export interface AdminStats {
  artisans_total: number;
  artisans_pending: number;
  artisans_verified: number;
  artisans_suspended: number;
  artisans_created_this_month?: number;
  artisans_with_cip?: number;
  artisans_with_full_photo?: number;
  clients_total: number;
  requests_total: number;
  requests_pending: number;
  requests_accepted: number;
  requests_completed: number;
  requests_rejected: number;
  requests_cancelled: number;
  reviews_total: number;
  reviews_hidden: number;
  reviews_published?: number;
  subscriptions_active: number;
  subscriptions_pending: number;
  subscriptions_expired?: number;
  subscriptions_expiring_soon?: number;
}

export interface ArtisanServiceOffer {
  id: number;
  is_active: boolean;
  service: Service;
}

export interface ClientReview {
  id: number;
  rating: number;
  comment: string | null;
  moderation_status: string;
  created_at: string;
  author_name?: string | null;
  service_request?: {
    id: number;
    title: string;
    artisan_profile?: { id: number; display_name: string } | null;
  } | null;
}

export interface AppNotification {
  id: number;
  type: string;
  title: string;
  body: string;
  data: Record<string, unknown> | null;
  read_at: string | null;
  created_at: string;
}

export interface RequestMessage {
  id: number;
  service_request_id: number;
  sender_id: number;
  body: string | null;
  type: 'text' | 'audio' | 'image' | 'file';
  attachment: {
    name: string | null;
    mime: string | null;
    size: number | null;
    kind: 'audio' | 'image' | 'file';
  } | null;
  created_at: string;
  read_at: string | null;
  is_mine: boolean;
  is_read: boolean;
  sender?: {
    id: number;
    first_name: string;
    last_name: string;
    role: string;
  } | null;
}
