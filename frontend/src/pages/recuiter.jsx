import React from "react";
import ReactDOM from "react-dom";
import "../pages/pages.css"

class Recuiter extends React.Component {

    render() {
        return (
            <>
                <div className="login-body ">
                    <div className="fm-adm-page">
                        <h1>Recuiter Login </h1>
                        <form>
                            <div className="mb-3">
                                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" required />
                                {/* <div id="emailHelp" className="form-text mt-2" >We'll never share your email with anyone else.</div> */}
                            </div>
                            <div className="mb-3">
                                <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                                <input type="password" className="form-control" id="exampleInputPassword1" required/>
                            </div>
                           
                            <button type="submit" className="btn btn-primary">Submit</button>
                        </form>
                    </div>
                </div>
            </>
        )
    }
}
export default Recuiter;