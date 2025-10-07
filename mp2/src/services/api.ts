import axios from 'axios';
export const api = {
    getItems: () => axios.get('/api/item'),
}