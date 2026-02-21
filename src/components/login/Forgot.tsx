import { useState } from "react";
import "../../assets/css/login.css"
import ErrorBanner from './error/ErrorBanner';
import { ErrorObject } from './error/ErrorObject';
import api from "../../service";

function Forgot() {

    const [email,setEmail] = useState("")
    const [errorMessage, setErrorMessage] = useState<ErrorObject>({});

    const handleSubmit = async (e: any) => {
        e.preventDefault()
        if (email === "") {
            setErrorMessage({ message: "no empty fields" })
            return;
        }
        try {
            const data = await api.postData("forget", {"email":email});
           console.log(data)
        } catch (error) {
            // Handle errors
            console.error('Error:', error);
            setErrorMessage({ message: "Something went wrong." });
        }
    }

    return (
        <div className="body">
            <div className="container-login">
                <div className="login-box" style={{marginTop:"15%"}}>
                    <h2>Forgot your password ?</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-box">
                            <input
                                onChange={(e)=> setEmail(e.target.value)}
                                type="email"
                                name="email"
                                value={email}
                            />
                            <label>Email</label>
                        </div>
                        <div className="forgot-pass">
                            <a href="/login">Want to login ?</a>
                        </div>
                        <button type="submit" className="btn">Send</button>
                    </form>
                    <center>{errorMessage.message && <ErrorBanner error={errorMessage} onClose={() => setErrorMessage({})} />}</center>
                </div>
                {Array.from({ length: 50 }, (_, i) => (
                    <span key={i} style={{ '--i': i }}></span>
                ))}
            </div>
        </div>
    )
}

export default Forgot;