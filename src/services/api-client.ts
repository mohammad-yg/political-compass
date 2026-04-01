import { SERVICE_BASE_URL } from "./constants";

export const createApiClient = () => {
    return apiClient;
}

const apiClient = {
    get: (url: string) => {
        return fetch(urlCombine(url))
    },
    post: (url: string, data: BodyInit) => {
        fetch(urlCombine(url), { method: 'POST', body: data })
    },
}

const urlCombine = (url: string) => {
    if (url.startsWith('/'))
        return SERVICE_BASE_URL + url;

    return SERVICE_BASE_URL + '/' + url;
}