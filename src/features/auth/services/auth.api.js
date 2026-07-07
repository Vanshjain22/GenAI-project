import axios from "axios" 

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",   //Helps to shorten the code by preventing repetition afterwards
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("careerai_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("careerai_token");
    }
    return Promise.reject(error);
  }
);

export async function register({username, email, password}){
    try{
        const response = await api.post("/api/auth/register",{
            username, email, password
        })
        if (response?.data?.token) {
            localStorage.setItem("careerai_token", response.data.token);
        }
        return response.data 

    } catch(err){
        console.log(err)
    }
    
}

export async function login({email,password}){
    try{
        const response = await api.post("/api/auth/login",{
            email, password
        })
        if (response?.data?.token) {
            localStorage.setItem("careerai_token", response.data.token);
        }
        return response.data
    } catch (err){
        console.log(err)
    }
}

export async function logout() {
  try {
    const response = await api.post("/api/auth/logout")
    localStorage.removeItem("careerai_token");
    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function getUser() {
  try {
    const response = await api.get("/api/auth/get-user")
    return response.data;
  } catch (err) {
    console.log(err);
  }
}