import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  navItems = [
    { label: 'Screens',   route: '/screens',   icon: '🖥️' },
    { label: 'Tenants',   route: '/tenants',   icon: '🏢' },
    { label: 'Campaigns', route: '/campaigns', icon: '📢' },
    { label: 'Media',     route: '/media',     icon: '🎬' },
    { label: 'Users',     route: '/users',     icon: '👥' },
  ];
}