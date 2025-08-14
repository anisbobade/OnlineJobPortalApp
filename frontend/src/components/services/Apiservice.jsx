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
        return axios.post("http://localhost:3700/userregister", data);
    }

    //user login
    saveuserlogin(data){
        return axios.post("http://localhost:3700/userlogin", data, {
            withCredentials: true 
        });
    }

    // Recruiter registration
    saverecuiterregister(data) {
        return axios.post("http://localhost:3700/recuiterregister", data);
    }

    // Recruiter login
     saverecuiterlogin(data) {
         return axios.post("http://localhost:3700/recuiterlogin", data, {
             withCredentials: true 
         });
     }

}

export default new Apiservice();

