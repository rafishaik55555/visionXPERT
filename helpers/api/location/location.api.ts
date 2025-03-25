    import { APIRequestContext } from '@playwright/test';

    export class LocationAPI {
        
        constructor(private request: APIRequestContext) {}

        async getLocationId() {
            // Get a user id in the current organizationId
            const baseUrl = "https://pp1-gmnupr-api.visionx.solutions"; // process.env.baseURL;
            const orgId = "200201"; // process.env.OrgId;
            const basicAuthUser = "UpriseClient"; // process.env.BasicAuthUser;
            const basicAuthPwd = "b8RQNiXLBdi3UOIrfT0JseNfY7PfJAwi"; // process.env.BasicAuthPwd;

            const headers = {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': 'Basic ' + Buffer.from(`${basicAuthUser}:${basicAuthPwd}`).toString('base64')
            };

            const locationResponse = await this.request.get(`${baseUrl}/organization/Locations?orgId=${orgId}`, {
            headers
            });
            
            // Selecting a location in the provided Org
            const responseLocations = await locationResponse.json();
            const location = responseLocations.find((loc: { status?: string; id: string }) => (loc.status === 'Enabled' || loc.status === undefined));
            const locationIdParam = location.id;

            return locationIdParam;
        }
        
    }