import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';

const Login = () => {
  const [Values, setValues] = useState({ username: '', password: '' ,})
	
	

		const change = (e) => {
			const {name, value } = e.target
			setValues({ ...Values, [name]: value})
		}
	
		const navigate = useNavigate()
		

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
			if (
				Values.username === '' ||
				Values.password === '' 
			) { 
				alert('All fields are required')
			}
			else {
				const response = await axios.post('http://localhost:5000/api/v1/login', Values)
				console.log(response.data)
				localStorage.setItem('id', response.data.id)
				localStorage.setItem('token', response.data.token)
				navigate('/');
				//alert(response.data.message)
			}

		}
		catch(error){
			console.log(error)
		}
   
  };

  return (
    <div className='bg-[#f5f0e8] flex justify-center items-center'
    style={{ minHeight: '100vh' }}>
      <div className='container p-4'>
        <h1 className='text-2xl text-[#black] text-center font-semibold py-8'>Admin Login</h1>

<div className='container p-5 border-2 border-gray-400 rounded-md shadow-lg'>
<div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
        <input
        className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2"
          type="text"
          placeholder="Enter your username"
          onChange={change}
          name="username"
            value = { Values.username}
            required
          
        />
</div>

<div className='grid grid-cols-[400px_1fr] gap-4 items-center-3'>
        <input
        className="w-full max-w-xl border border-gray-300 rounded-md px-3 py-2"
          type="password"
          placeholder="Password"
          onChange={change}
          name="password"
          value={Values.password}
          required
        />
</div>

<div>
        <button className='px-6 py-3 bg-[#4a3e38] text-white rounded-md hover:bg-[#2c2420] border border-black transition'
        onClick={handleLogin}>
          Login
        </button>
</div>
    </div>
    </div>
    </div>
  );
}

export default Login