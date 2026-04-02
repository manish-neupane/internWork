import { Routes } from '@angular/router';
import { LayoutComponent } from './shared/component/layout/layout.component';
import { ScreenComponent } from './inventory/screen/component/screen-list/screen-list.component';
import { TenantsComponent } from './core/tenant/component/tenants/tenants.component';
import { CampaignsComponent } from './core/campaigns/component/campaign-list/campaigns.component';
import { MediaComponent } from './inventory/media/component/creatives/media.component';
import { UsersComponent } from './core/users/users.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'screens',   component: ScreenComponent },
      { path: 'tenants',   component: TenantsComponent },
      { path: 'campaigns', component: CampaignsComponent },
      { path: 'media',     component: MediaComponent },
      { path: 'users',     component: UsersComponent },
      { path: '',          redirectTo: 'screens', pathMatch: 'full' },
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];