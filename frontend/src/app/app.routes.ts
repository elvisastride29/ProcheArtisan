import { Routes } from '@angular/router';
import { authGuard, guestGuard, roleGuard } from './core/auth/auth.guards';
import { AdminLayoutComponent } from './layouts/admin-layout.component';
import { ArtisanLayoutComponent } from './layouts/artisan-layout.component';
import { ClientLayoutComponent } from './layouts/client-layout.component';
import { PublicLayoutComponent } from './layouts/public-layout.component';
import { ArtisanPublicPageComponent } from './features/public/artisan-public-page.component';
import { HomePageComponent } from './features/public/home-page.component';
import { LoginPageComponent } from './features/public/login-page.component';
import { ForgotPasswordPageComponent } from './features/public/forgot-password-page.component';
import { ResetPasswordPageComponent } from './features/public/reset-password-page.component';
import { RegisterArtisanPageComponent } from './features/public/register-artisan-page.component';
import { RegisterChoicePageComponent } from './features/public/register-choice-page.component';
import { RegisterClientPageComponent } from './features/public/register-client-page.component';
import { GoogleCallbackPageComponent } from './features/public/google-callback-page.component';
import { SearchPageComponent } from './features/public/search-page.component';
import { ClientArtisanPageComponent } from './features/client/artisan-page.component';
import { ClientDashboardPageComponent } from './features/client/dashboard-page.component';
import { ClientNewRequestPageComponent } from './features/client/new-request-page.component';
import { ClientNotificationsPageComponent } from './features/client/notifications-page.component';
import { ClientRequestDetailPageComponent } from './features/client/request-detail-page.component';
import { ClientRequestsPageComponent } from './features/client/requests-page.component';
import { ClientReviewsPageComponent } from './features/client/reviews-page.component';
import { ClientSearchPageComponent } from './features/client/search-page.component';
import { ClientSecurityPageComponent } from './features/client/security-page.component';
import { ClientSettingsPageComponent } from './features/client/settings-page.component';
import { ContactPageComponent } from './features/public/contact-page.component';
import { PricingPageComponent } from './features/public/pricing-page.component';
import { PrivacyPageComponent, TermsPageComponent } from './features/public/legal-pages';
import {
  AboutPageComponent,
  BecomeArtisanPageComponent,
  HowItWorksPageComponent,
} from './features/public/static-public-pages';
import { ArtisanAccountPageComponent } from './features/artisan/account-page.component';
import { ArtisanAchievementsPageComponent } from './features/artisan/achievements-page.component';
import { ArtisanDashboardPageComponent } from './features/artisan/dashboard-page.component';
import { ArtisanLocationsPageComponent } from './features/artisan/locations-page.component';
import { ArtisanNotificationsPageComponent } from './features/artisan/notifications-page.component';
import { ArtisanProfilePageComponent } from './features/artisan/profile-page.component';
import { ArtisanAvailableRequestsPageComponent } from './features/artisan/available-requests-page.component';
import { ArtisanRequestDetailPageComponent } from './features/artisan/request-detail-page.component';
import { ArtisanRequestsPageComponent } from './features/artisan/requests-page.component';
import { ArtisanReviewsPageComponent } from './features/artisan/reviews-page.component';
import { ArtisanSecurityPageComponent } from './features/artisan/security-page.component';
import { ArtisanServicesPageComponent } from './features/artisan/services-page.component';
import { ArtisanSettingsPageComponent } from './features/artisan/settings-page.component';
import { ArtisanSubscriptionPageComponent } from './features/artisan/subscription-page.component';
import { AdminArtisanDetailPageComponent } from './features/admin/artisan-detail-page.component';
import { AdminArtisansPageComponent } from './features/admin/artisans-page.component';
import { AdminArtisansPendingPageComponent } from './features/admin/artisans-pending-page.component';
import { AdminArtisansSuspendedPageComponent } from './features/admin/artisans-suspended-page.component';
import { AdminCategoriesPageComponent } from './features/admin/categories-page.component';
import { AdminClientDetailPageComponent } from './features/admin/client-detail-page.component';
import { AdminClientEditPageComponent } from './features/admin/client-edit-page.component';
import { AdminClientsPageComponent } from './features/admin/clients-page.component';
import { AdminDashboardPageComponent } from './features/admin/dashboard-page.component';
import { AdminNotificationsPageComponent } from './features/admin/notifications-page.component';
import { AdminPlansPageComponent } from './features/admin/plans-page.component';
import { AdminProfilePageComponent } from './features/admin/profile-page.component';
import { AdminSecurityPageComponent } from './features/admin/security-page.component';
import { AdminRequestDetailPageComponent } from './features/admin/request-detail-page.component';
import { AdminRequestsPageComponent } from './features/admin/requests-page.component';
import { AdminReviewsPageComponent } from './features/admin/reviews-page.component';
import { AdminServicesPageComponent } from './features/admin/services-page.component';
import { AdminSettingsPageComponent } from './features/admin/settings-page.component';
import { AdminStatisticsPageComponent } from './features/admin/statistics-page.component';
import { AdminSubscriptionsPageComponent } from './features/admin/subscriptions-page.component';
import { PlaceholderPageComponent } from './shared/placeholder-page.component';

const page = (path: string, title: string) => ({
  path,
  component: PlaceholderPageComponent,
  data: { title },
});

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', component: HomePageComponent },
      { path: 'search', component: SearchPageComponent },
      { path: 'artisans/:id', component: ArtisanPublicPageComponent },
      { path: 'login', component: LoginPageComponent, canActivate: [guestGuard] },
      { path: 'auth/google/callback', component: GoogleCallbackPageComponent },
      { path: 'mot-de-passe-oublie', component: ForgotPasswordPageComponent, canActivate: [guestGuard] },
      { path: 'reinitialiser-mot-de-passe', component: ResetPasswordPageComponent, canActivate: [guestGuard] },
      { path: 'register', component: RegisterChoicePageComponent, canActivate: [guestGuard] },
      { path: 'register/client', component: RegisterClientPageComponent, canActivate: [guestGuard] },
      { path: 'register/artisan', component: RegisterArtisanPageComponent, canActivate: [guestGuard] },
      { path: 'devenir-artisan', component: BecomeArtisanPageComponent },
      { path: 'comment-ca-marche', component: HowItWorksPageComponent },
      { path: 'tarifs', component: PricingPageComponent },
      { path: 'a-propos', component: AboutPageComponent },
      { path: 'confidentialite', component: PrivacyPageComponent },
      { path: 'conditions', component: TermsPageComponent },
      { path: 'contact', component: ContactPageComponent },
      page('maintenance', 'Maintenance'),
    ],
  },
  {
    path: 'client',
    component: ClientLayoutComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['client'] },
    children: [
      { path: 'dashboard', component: ClientDashboardPageComponent },
      { path: 'search', component: ClientSearchPageComponent },
      { path: 'artisans/:id', component: ClientArtisanPageComponent },
      { path: 'requests/new', component: ClientNewRequestPageComponent },
      { path: 'requests', component: ClientRequestsPageComponent },
      { path: 'requests/:id', component: ClientRequestDetailPageComponent },
      { path: 'reviews', component: ClientReviewsPageComponent },
      { path: 'notifications', component: ClientNotificationsPageComponent },
      { path: 'profile', component: ClientSettingsPageComponent },
      { path: 'settings', component: ClientSettingsPageComponent },
      { path: 'security', component: ClientSecurityPageComponent },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  {
    path: 'artisan',
    component: ArtisanLayoutComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['artisan'] },
    children: [
      { path: 'dashboard', component: ArtisanDashboardPageComponent },
      { path: 'profile', component: ArtisanProfilePageComponent },
      { path: 'services', component: ArtisanServicesPageComponent },
      { path: 'locations', component: ArtisanLocationsPageComponent },
      { path: 'achievements', component: ArtisanAchievementsPageComponent },
      { path: 'requests', component: ArtisanRequestsPageComponent },
      { path: 'requests/available', component: ArtisanAvailableRequestsPageComponent },
      { path: 'requests/:id', component: ArtisanRequestDetailPageComponent },
      { path: 'reviews', component: ArtisanReviewsPageComponent },
      { path: 'notifications', component: ArtisanNotificationsPageComponent },
      { path: 'subscription', component: ArtisanSubscriptionPageComponent },
      { path: 'account', component: ArtisanAccountPageComponent },
      { path: 'settings', component: ArtisanSettingsPageComponent },
      { path: 'security', component: ArtisanSecurityPageComponent },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] },
    children: [
      { path: 'dashboard', component: AdminDashboardPageComponent },
      { path: 'statistics', component: AdminStatisticsPageComponent },
      { path: 'artisans/pending', component: AdminArtisansPendingPageComponent, data: { status: 'pending' } },
      { path: 'artisans/suspended', component: AdminArtisansSuspendedPageComponent, data: { status: 'suspended' } },
      { path: 'artisans/:id', component: AdminArtisanDetailPageComponent },
      { path: 'artisans', component: AdminArtisansPageComponent, data: { status: '' } },
      { path: 'clients/:id/edit', component: AdminClientEditPageComponent },
      { path: 'clients/:id', component: AdminClientDetailPageComponent },
      { path: 'clients', component: AdminClientsPageComponent },
      { path: 'categories', component: AdminCategoriesPageComponent },
      { path: 'services', component: AdminServicesPageComponent },
      { path: 'requests/:id', component: AdminRequestDetailPageComponent },
      { path: 'requests', component: AdminRequestsPageComponent },
      { path: 'reviews', component: AdminReviewsPageComponent },
      { path: 'subscriptions', component: AdminSubscriptionsPageComponent },
      { path: 'plans', component: AdminPlansPageComponent },
      { path: 'subscription-plans', redirectTo: 'plans', pathMatch: 'full' },
      { path: 'settings', component: AdminSettingsPageComponent },
      { path: 'notifications', component: AdminNotificationsPageComponent },
      { path: 'profile', component: AdminProfilePageComponent },
      { path: 'security', component: AdminSecurityPageComponent },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  { path: '**', redirectTo: '' },
];
