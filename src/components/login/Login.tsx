import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import "../../assets/css/login.css"
import ErrorBanner from './error/ErrorBanner';
import axios from "axios"
import { ErrorObject } from './error/ErrorObject';

function Login({setAuthenticated}) {
    const navigate = useNavigate()

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [errorMessage, setErrorMessage] = useState<ErrorObject>({});;

    const handleInputChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault()
        
        if (form.email === "" || form.password === "") {
            setErrorMessage({ message: "no empty fields" })
            return;
        }

        axios.post(`http://127.0.0.1:8000/login`, form, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }).then(res => res.data).then(response => {
            if (response.status === 401) {
                setErrorMessage({ message: response.error });
            } else {
                window.localStorage.setItem("token", response.token)
                window.localStorage.setItem("userid", response.userId)
                window.localStorage.setItem("role", response.role)
                setAuthenticated(true)
                navigate("/")
            }
        }).catch(error => {
            setErrorMessage({ message: "Something went wrong." });
            throw error;
        });
    }

    return (
        <div className="body">
            <div className="container-login">
                <div className="login-box">
                    <h2>Login</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-box">
                            <input
                                onChange={handleInputChange}
                                type="email"
                                value={form.email}
                                name="email"
                            />
                            <label>Email</label>
                        </div>
                        <div className="input-box">
                            <input
                                onChange={handleInputChange}
                                type="password"
                                value={form.password}
                                name="password"
                            />
                            <label>Password</label>
                        </div>
                        <div className="forgot-pass">
                            <a href="/forgetpassword">Forgot your password?</a>
                        </div>
                        <button style={{ marginBottom: "10%" }} type="submit" className="btn">Login</button>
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

export default Login;