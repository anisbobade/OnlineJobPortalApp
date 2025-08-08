import axios from "axios";

class Apiservice {
    // Admin login
    savelogin(data) {
        return axios.post("http://localhost:3700/login", data, {
            withCredentials: true 
        });
    }

    //  User registration
    saveregister(data) {
        return axios.post("http://localhost:3700/register", data);
    }

    //user login
    saveuserlogin(data){
        return axios.post("http://localhost:3700/userlogin", data, {
            withCredentials: true 
        });
    }
}

export default new Apiservice();

