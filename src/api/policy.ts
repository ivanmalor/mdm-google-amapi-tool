export class PolicyAPI {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    async getPolicyList(accessToken: string): Promise<any> {
        const response = await fetch(`${this.baseUrl}/policies`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        return this.handleResponse(response);
    }

    async getPolicyDetails(policyId: string, accessToken: string): Promise<any> {
        const response = await fetch(`${this.baseUrl}/policies/${policyId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        return this.handleResponse(response);
    }

    async applyPolicy(policyId: string, deviceId: string, accessToken: string): Promise<any> {
        const response = await fetch(`${this.baseUrl}/policies/${policyId}/apply`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ deviceId })
        });
        return this.handleResponse(response);
    }

    private async handleResponse(response: Response): Promise<any> {
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'An error occurred');
        }
        return response.json();
    }
}