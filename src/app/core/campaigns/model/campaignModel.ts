export interface Campaign {
    id: number;
    tenantId: number;
    tenantName: string;
    campaignName: string;
    startDate: Date;
    endDate: Date;
    budget: number;
    status: string;
    createdBy?: number;

}

export interface createCampaign {
    tenantId: number;  
    campaignName: string;
    startDate: Date;
    endDate: Date;
    budget: number;
    createdBy?: number;
}

export interface updateCampaign {
    id: number;
    tenantId: number;
    campaignName: string;
    startDate: Date;
    endDate: Date;
    budget: number;
    status: string;
}       

export interface deleteCampaign {
    id: number; 
}   


export interface getCampaign{
    id: number;
    tenantId: number;   
    tenantName: string;
    campaignName: string;
    startDate: Date;
    endDate: Date;
    budget: number;
    status: string;
}
