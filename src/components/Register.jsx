import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [err, setErr] = useState(false)
    const navigate = useNavigate()


    const onHandleSubmit = async (event) => {
        try {
            event.preventDefault()
            const userDetails = { username, email, password }
            let getData = await fetch(`http://localhost:3001/users?email=${email}`)
            let jsonRes = await getData.json()
            if (jsonRes.length > 0) {
                setErr(true)
            } else {
                let res = await fetch(`http://localhost:3001/users`, {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(userDetails)
                })
                if (res.ok) {
                    navigate('/login')
                }
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <fieldset className="register-box">
            <legend>Register_Page</legend>
            <form className="register-form" onSubmit={onHandleSubmit}>
                <label>UserName:</label><br />
                <input type="text" required onChange={(event) => setUsername(event.target.value)} /><br />
                <label>Email:</label><br />
                <input type="email" required onChange={(event) => setEmail(event.target.value)} /><br />
                <label>Password:</label><br />
                <input type="password" required onChange={(event) => setPassword(event.target.value)} /><br />
                {err && <p className="error-msg">User Already Exists!!!</p>}
                <button>Sign Up</button>
                <Link to='/login' className="signin-link">Sign In</Link>
            </form>
        </fieldset>


    )
}

export default Register 