# Google Android AMAPI Tool

This project is a tool for accessing the Google Android AMAPI for Mobile Device Management (MDM) devices. It focuses on the device and policy endpoints, allowing users to manage devices and policies effectively.

## Project Structure

```
google-amapi-tool
├── src
│   ├── index.ts          # Entry point of the application
│   ├── api
│   │   ├── device.ts     # Device API interactions
│   │   └── policy.ts     # Policy API interactions
│   ├── auth
│   │   └── googleAuth.ts  # Authentication using Google account credentials
│   └── utils
│       └── helpers.ts    # Utility functions for error handling and response formatting
├── config
│   └── default.json      # Configuration settings for API access
├── package.json          # npm configuration and dependencies
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd google-amapi-tool
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Configure API credentials:**
   Update the `config/default.json` file with your Google API credentials, including client ID and API keys.

4. **Run the application:**
   ```
   npm start
   ```

## Usage

- **Device Management:**
  - Use the `DeviceAPI` class from `src/api/device.ts` to interact with device endpoints.
  - Methods include:
    - `getDeviceList()`
    - `getDeviceDetails(deviceId)`
    - `updateDevice(deviceId, deviceData)`

- **Policy Management:**
  - Use the `PolicyAPI` class from `src/api/policy.ts` to interact with policy endpoints.
  - Methods include:
    - `getPolicyList()`
    - `getPolicyDetails(policyId)`
    - `applyPolicy(policyId, deviceId)`

## Authentication

The project uses OAuth2 for authentication. The `authenticate` function in `src/auth/googleAuth.ts` handles the authentication process using personal Google account credentials and retrieves access tokens for API access.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.