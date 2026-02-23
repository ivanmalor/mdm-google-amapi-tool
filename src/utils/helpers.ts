export function handleError(error: any): void {
    console.error('An error occurred:', error);
}

export function formatResponse(response: any): any {
    return {
        status: response.status,
        data: response.data,
        message: response.statusText,
    };
}