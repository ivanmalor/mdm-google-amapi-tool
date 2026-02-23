class DeviceAPI {
    constructor(private accessToken: string) {}

    async getDeviceList(): Promise<any> {
        const response = await fetch('https://androidmanagement.googleapis.com/v1/enterprises/{enterpriseId}/devices', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${this.accessToken}`,
                'Accept': 'application/json'
            }
        });
        return this.handleResponse(response);
    }

    async getDeviceDetails(deviceId: string): Promise<any> {
        const response = await fetch(`https://androidmanagement.googleapis.com/v1/enterprises/{enterpriseId}/devices/${deviceId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${this.accessToken}`,
                'Accept': 'application/json'
            }
        });
        return this.handleResponse(response);
    }

    async updateDevice(deviceId: string, deviceData: any): Promise<any> {
        const response = await fetch(`https://androidmanagement.googleapis.com/v1/enterprises/{enterpriseId}/devices/${deviceId}`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${this.accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(deviceData)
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

export default DeviceAPI;