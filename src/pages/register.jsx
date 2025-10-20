import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';

const Register = () => {
    const { createUser, setUser, updateUser } = use(AuthContext)
    const [nameError, setNameError] = useState('')
    const location = useLocation()
    const navigate = useNavigate()

    const handleRegister = (e) => {
        e.preventDefault()
        const inputs = e.target;
        const name = inputs.name.value;
        if (name.length < 5) {
            return setNameError('Name Should be more then 5 charecter')
        } else {
            setNameError('')
        }
        const photo = inputs.photo.value;
        const email = inputs.email.value;
        const password = inputs.password.value;
        // console.log({ name, photo, email, password });
        createUser(email, password)
            .then(result => {

                const user = result.user;
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        user.displayName = name;
                        user.photoURL = photo
                        setUser(user)
                        navigate(location.state ? location.state : '/')

                    })
                    .catch(err => {
                        setUser(user)
                        console.log(err);

                    })
            })

            .catch(error => {
                console.log(error);
            })



    }
    return (
        <div className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-center text-2xl'>Register your account</h2>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        {/* Name */}
                        <label className="label">Name</label>
                        <input name='name' type="text" className="input" placeholder="Name" />
                        {nameError && <p className='text-xs text-error'>{nameError}</p>}
                        {/* Photo url */}
                        <label className="label">Photo Url</label>
                        <input name='photo' type="text" className="input" placeholder="Photo Url" />
                        {/* email */}
                        <label className="label">Email</label>
                        <input name='email' type="email" className="input" placeholder="Email" />
                        {/* Password */}
                        <label className="label">Password</label>
                        <input name='password' type="password" className="input" placeholder="Password" />
                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        <p className='text-center'>Already have an account ? <Link className=' text-secondary' to='/auth/login'>Login</Link></p>

                    </fieldset>
                </form>
            </div>

        </div>
    );
};

export default Register;