import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [err, setErr] = useState(false)
    const navigate = useNavigate()

    const onHandleSubmit = async (event) => {
        try {
            event.preventDefault()
            let getData = await fetch(`http://localhost:3001/users?email=${email}`);
            let jsonRes = await getData.json()
            if (jsonRes.length == 0) {
                setErr(true)
            } else {
                if (jsonRes[0].password == password) {
                    setErr(false)
                    localStorage.setItem("login_user", jsonRes[0].id)
                    navigate('/')
                } else {
                    setErr(true)
                }
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <fieldset className="login-box">
            <legend>Login_Page</legend>
            <form className="login-form" onSubmit={onHandleSubmit}>
                <label>Email:</label><br />
                <input type="email" required onChange={(event) => setEmail(event.target.value)} /><br />
                <label>Password:</label><br />
                <input type="password" required onChange={(event) => setPassword(event.target.value)} /><br /><br />
                {err && <p className="error-msg">Invalid Credentials!</p>}
                <button>Sign In</button>
                <h4>Don't Have an Account? <Link to='/register'>Register</Link></h4>
            </form>
        </fieldset>

    )
}

export default Login
