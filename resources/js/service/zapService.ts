import { api } from "@/axios/axios"

export const addTaskAPI = (url: any) => {
    api.get('/addtask', url);
}
export const scanOWASPAPI = (url: any) => {
    api.get('/scanowasp', url);
}
export const scanOWASPShort = (url: any) => {
    api.get('/scanowasp/short', url);
}