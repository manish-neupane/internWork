import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TenantService, Tenant, PostTenant, PutTenant } from '../../service/tenant.service';
import { DatePipe } from '@angular/common';
import { takeUntil } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-tenants',
  standalone: true,
  imports: [FormsModule,DatePipe],
  templateUrl: './tenants.component.html',
  styleUrls: ['./tenants.component.css']
})
export class TenantsComponent {

  tenants: Tenant[] = [];
  loading = false;
  error = '';

  showForm = false;
  isEditing = false;

  formData = {
    id: 0,
    tenantName: '',
    status: 'Active'
  };

  constructor(private tenantService: TenantService) {
    this.loadTenants();
  }

  loadTenants() {
    this.loading = true;
    this.error = '';
    this.tenantService.getAll().subscribe({
      next: (res) => {
        if (res.success) {
          this.tenants = res.data;
        }
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load tenants';
        this.loading = false;
      }
    });
  }

  openAddForm() {
    this.isEditing = false;
    this.formData = { id: 0, tenantName: '', status: 'Active' };
    this.showForm = true;
  }

  openEditForm(tenant: Tenant) {
    this.isEditing = true;
    this.formData = {
      id: tenant.id,
      tenantName: tenant.tenantName,
      status: tenant.status
    };
    this.showForm = true;
  }

  submitForm() {
    if (this.isEditing) {
      const payload: PutTenant = {
        id: this.formData.id,
        tenantName: this.formData.tenantName,
        status: this.formData.status
      };
      this.tenantService.put(payload).subscribe({
        next: () => { this.showForm = false; this.loadTenants(); },
        error: () => { this.error = 'Failed to update tenant'; }
      });
    } else {
      const payload: PostTenant = {
        tenantName: this.formData.tenantName,
        status: this.formData.status
      };
      this.tenantService.post(payload)
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: () => { this.showForm = false; this.loadTenants(); },
        error: () => { this.error = 'Failed to add tenant'; }
      });
    }
  }

  deleteTenant(id: number) {
    this.tenantService.delete({ id, updatedBy: 1 }).subscribe({
      next: () => { this.loadTenants(); },
      error: () => { this.error = 'Failed to delete tenant'; }
    });
  }

  cancelForm() {
    this.showForm = false;
  }
}