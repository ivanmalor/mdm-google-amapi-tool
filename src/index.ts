import { authenticate } from './auth/googleAuth';
import { DeviceAPI } from './api/device';
import { PolicyAPI } from './api/policy';

async function main() {
    try {
        // Authenticate using personal Google account credentials
        const authClient = await authenticate();

        // Initialize API clients
        const deviceAPI = new DeviceAPI(authClient);
        const policyAPI = new PolicyAPI(authClient);

        // Example usage of DeviceAPI
        const devices = await deviceAPI.getDeviceList();
        console.log('Device List:', devices);

        // Example usage of PolicyAPI
        const policies = await policyAPI.getPolicyList();
        console.log('Policy List:', policies);

    } catch (error) {
        console.error('Error initializing the application:', error);
    }
}

main();