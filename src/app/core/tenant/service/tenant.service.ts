import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface Tenant {
  id: number;
  tenantName: string;
  status: string;
  createdAt: string;
  isDeleted: boolean;
}

export interface PostTenant {
  tenantName: string;
  status: string;
}

export interface PutTenant {
  id: number;
  tenantName: string;
  status: string;
}

export interface DeleteTenant {
  id: number;
  updatedBy: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class TenantService {

  private base = `${environment.apiUrl}/Tenant`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<Tenant[]>> {
    return this.http.get<ApiResponse<Tenant[]>>(`${this.base}/GetTenantList`);
  }

  post(payload: PostTenant): Observable<ApiResponse<Tenant[]>> {
    return this.http.post<ApiResponse<Tenant[]>>(`${this.base}/PostTenant`, payload);
  }

  put(payload: PutTenant): Observable<ApiResponse<Tenant[]>> {
    return this.http.put<ApiResponse<Tenant[]>>(`${this.base}/PutTenant`, payload);
  }

  delete(payload: DeleteTenant): Observable<ApiResponse<Tenant>> {
    return this.http.delete<ApiResponse<Tenant>>(`${this.base}/DeleteTenant`, { body: payload });
  }
}