import { Link } from "react-router-dom";
import "./login.css";

const Signup = () => {
  return (
    <div className='bg-gray-200 h-screen flex'>
      <div className='w-1/2 p-16'>
        <form className='bg-white h-full p-8 rounded-lg shadow-xl flex justify-center items-center'>
          <div className='w-full'>
            <h1 className='text-center font-bold text-5xl text-teal-500'>
              Create Account
            </h1>
            <p className='text-center mt-5 text-gray-500'>
              Please signup to have an account
            </p>

            <div className='mt-4'>
              <label className='block text-gray-600 text-lg' htmlFor='username'>
                Username
              </label>
              <input
                className='border w-full py-4 px-6 rounded-md'
                type='text'
                name='username'
                id='username'
              />
            </div>
            <div className='mt-4'>
              <label className='block text-gray-600 text-lg' htmlFor='email'>
                Email
              </label>
              <input
                className='border w-full py-4 px-6 rounded-md'
                type='email'
                name='email'
                id='email'
              />
            </div>
            <div className='mt-5'>
              <label className='block text-gray-600 text-lg' htmlFor='password'>
                Password
              </label>
              <input
                className='border w-full py-4 px-6 rounded-md'
                type='password'
                name='password'
                id='password'
              />
            </div>

            <button className='bg-teal-500 w-full mt-6 p-5 text-white uppercase text-lg rounded-lg'>
              Sign Up
            </button>
            <p className='mt-4 text-gray-600'>
              Already have an account{" "}
              <Link className='text-teal-500 uppercase' to='/login'>
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
      <div className='w-1/2 bg-teal-500 right'></div>
    </div>
  );
};

export default Signup;
