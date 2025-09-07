const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7777';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface FetchOptions {
    method?: HttpMethod;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    body?: any;
    headers?: Record<string, string>;
    token?: string;
}

export const sharedFetch = async <T>(
    endpoint: string,
    options: FetchOptions = {}
): Promise<T> => {
    const {
        method = 'GET',
        body,
        headers = {},
        token,
    } = options;

    const configHeaders = {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...headers,
    };

    const res = await fetch(`${BASE_URL}${endpoint}`, {
        method,
        headers: configHeaders,
        body: body ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({ message: 'Network error' }));
        // if (res.status === 401) {
        //     localStorage.removeItem('authToken');
        // }
        throw new Error(error.message, { cause: error });
    }

    return res.json();
};