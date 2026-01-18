import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
    const [credentials, setCredentials] = useState({ email: "", password: "", contact: "" });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credentials)
        });

        if (result) {
            setIsSubmitted(true);
            setCredentials({ email: "", password: "", contact: "" });
            navigate('/');
        };
    };

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.id]: e.target.value
        });
    };

    return (
        <div className="min-vh-100 d-flex flex-column justify-content-center align-items-center bg-light">
            <h1>Sign Up</h1>
            <div className="row justify-content-center w-100">

                {/* FORM */}
                <form className="col-12 col-md-6 col-lg-4 bg-white p-4 rounded shadow" onSubmit={handleSubmit}>
                    {/* EMAIL */}
                    <div className='mb-3'>
                        <label htmlFor="email" className="form-label">Email address<span className='required'> *</span></label>
                        <input type="email" className="form-control" id="email" value={setCredentials.email} onChange={handleChange} aria-describedby="emailHelp" required />
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>

                    {/* PASSWORD */}
                    <div className='mb-3'>
                        <label htmlFor="password" className="form-label">Password<span className='required'> *</span></label>
                        <input type="password" className="form-control" id="password" value={setCredentials.password} onChange={handleChange} aria-describedby="passwordHelp" required />
                        <div id="passwordHelp" className="form-text">Min. 8 Char</div>
                    </div>

                    {/* CONTACT */}
                    <div className='mb-3'>
                        <label htmlFor="phone" className="form-label">Contact<span className='required'> *</span></label>
                        <input type="tel" className="form-control" id="contact" value={setCredentials.contact} onChange={handleChange} aria-describedby="phoneHelp" required />
                    </div>

                    <button className='btn btn-warning d-block mx-auto'>Sign Up</button>
                </form>
            </div>
        </div>
    )
}