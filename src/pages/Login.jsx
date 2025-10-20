import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';

const Login = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [error, setError] = useState('')

    const { singInUser, setUser } = use(AuthContext)
    const handleLogin = (e) => {
        e.preventDefault()
        const form = e.target;

        const email = form.email.value;
        const password = form.password.value;
        singInUser(email, password)
            .then(res => {
                setUser(res.user)
                navigate(`${location.state ? location.state : '/'}`)
                e.target.reset()
            })
            .catch(error => {
                const errorCode = error.code;
                setError(errorCode)


            })


    }
    return (
        <div className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-center text-2xl'>Login your account</h2>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                        <label
                            className="label">Email</label>
                        <input
                            name='email' type="email"
                            className="input"
                            required
                            placeholder="Email" />
                        <label className="label">Password</label>
                        <input
                            name='password'
                            type="password"
                            className="input"
                            required
                            placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        {error && <p className='text-xs text-error'>{error}</p>}
                        <button className="btn btn-neutral mt-4">Login</button>
                        <p className='text-center'>Dont’t Have An Account ? <Link className=' text-secondary' to='/auth/register'>Register</Link></p>
                    </fieldset>
                </form>
            </div>

        </div>
    );
};

export default Login;