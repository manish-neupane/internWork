// import { Inject, Injectable } from "@angular/core";
// import { HttpClient, HttpParams } from "@angular/common/http";
// import { Observable } from "rxjs";
// import { environment } from "../../../../environments/environment";
// import { Campaign, createCampaign, updateCampaign,deleteCampaign,getCampaign, } from "../model/campaignModel";


// @Injectable({
//     providedIn: "root",
// })
// export class CampaignService {

//     constructor(private http: HttpClient) { };
//     private base = `${environment.apiUrl}/Campaign`;

//     getCampaignList(filter: CampaignSearchFilter = {}): Observable<ApiResponse<Campaign[]>> {
//         return this.http.get<ApiResponse<Campaign[]>>(`${this.base}/GetCampaignList`, {
//             params: new HttpParams({ fromObject: { ...filter } }),

//         });
//     }

//     postCampaign(payload: PostCampaign): Observable<ApiResponse<Campaign[]>> {
//         return this.http.post<ApiResponse<Campaign[]>>(`${this.base}/PostCampaign`, payload);
//     }   

//     putCampaign(payload: PutCampaign): Observable<ApiResponse<Campaign[]>> {
//         return this.http.put<ApiResponse<Campaign[]>>(`${this.base}/PutCampaign`, payload);
//     }   

//     deleteCampaign(payload: DeleteCampaign): Observable<ApiResponse<Campaign>> {
//         return this.http.delete<ApiResponse<Campaign>>(`${this.base}/DeleteCampaign`, {
//             body: payload
//         });
//     }
    
// }