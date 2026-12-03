import { api } from '@/axios/axios';

export const addTaskAPI = (url: string) => {
    return api.get('/addtask', { params: { url } });
};
export const scanOWASPAPI = (url: string) => {
    return api.get('/scanowasp', { params: { url } });
};
export const scanOWASPShort = (url: string) => {
    return api.get('/scanowasp/short', { params: { url } });
};
