export interface User {
  id: number;
  role: 'client' | 'artisan' | 'admin';
  account_status: 'active' | 'suspended';
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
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
  rating_average: string | number;
  reviews_count: number;
  category: Category | null;
  primary_location: { id: number; city: string; district: string | null; is_primary: boolean } | null;
  services?: { id: number; is_active: boolean; service: Service }[];
  locations?: { id: number; city: string; district: string | null; is_primary: boolean }[];
  achievements?: unknown[];
  reviews?: unknown[];
}

export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled';

export interface ClientServiceRequest {
  id: number;
  status: RequestStatus;
  title: string;
  description: string;
  city: string;
  district: string | null;
  preferred_date: string | null;
  preferred_time: string | null;
  photo_urls: string[];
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
  artisan_profile?: { id: number; display_name: string } | null;
  events?: { id: number; type: string; created_at: string }[];
  review?: ClientReview | null;
}

export interface ArtisanProfile {
  id: number;
  display_name: string;
  photo_url: string | null;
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

export interface SubscriptionPlan {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price_amount: number;
  currency: string;
  duration_days: number;
  features: string[] | null;
  is_active: boolean;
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
  } | null;
  category: Category | null;
  services?: ArtisanServiceOffer[];
  locations?: { id: number; city: string; district: string | null; is_primary: boolean }[];
  achievements?: ArtisanAchievement[];
  completeness: {
    has_category: boolean;
    has_active_service: boolean;
    has_primary_location: boolean;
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
  clients_total: number;
  requests_total: number;
  requests_pending: number;
  requests_accepted: number;
  requests_completed: number;
  reviews_total: number;
  reviews_hidden: number;
  subscriptions_active: number;
  subscriptions_pending: number;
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
