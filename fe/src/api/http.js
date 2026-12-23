import { clearSession, getSession } from './session';

export function getAuthHeaders() {
    const token = getSession()?.token;
    return token ? { Authorization: `Bearer ${token}` } : {};
}

export function handleUnauthorized(response) {
    if (response.status === 401) {
        clearSession();
        window.location.assign('/login');
        return true;
    }
    return false;
}
