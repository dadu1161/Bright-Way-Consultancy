import axios from 'axios'
export const apiCall = axios.create({
    // baseURL: "http://localhost:5000/api",
    baseURL: 'https://bright-way-consultancy.onrender.com/api',
    // withCredentials: true,
  

})
export const url = 'https://bright-way-consultancy.onrender.com/api'
  