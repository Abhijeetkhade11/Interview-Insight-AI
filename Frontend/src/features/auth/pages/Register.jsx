import React from 'react'
import '../auth.form.scss'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth';

const Register = () => {
  
    const navigate = useNavigate();
    const {handleRegister , loading} = useAuth();
    const [email, setEmail] =  React.useState('');
    const [password, setPassword] = React.useState('');
    const [username, setUsername] = React.useState('');

 const handleSubmit = async (e) => {
        e.preventDefault();
        await handleRegister({ email, password, username });
        navigate('/');
   }
 
    if(loading) {
        return <div>Loading...</div>
    }

  return (
   <main>
        <div className="form-container">
            <h1>Register</h1>
            <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input 
                    onChange={(e)=>{setUsername(e.target.value)}} value={username}
                    type="text" id='username' name="username"   placeholder='Enter your username' />
                </div>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input 
                    onChange={(e)=>{setEmail(e.target.value)}} value={email}
                    type="email" id='email' name="email"   placeholder='Enter your email' />
                </div>
                 <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input 
                    onChange={(e)=>{setPassword(e.target.value)}} value={password}
                    type="password" id='password' name="password" placeholder='Enter your password' />
                </div>
                <button className='button primary'>Register</button>
            </form>
            <p>Already have an account? <Link to='/login'>Login</Link></p>
        </div>
    </main>
  )
}

export default Register
