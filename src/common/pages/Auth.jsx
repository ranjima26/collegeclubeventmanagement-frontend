
import React, { useContext, useState } from 'react'
import { FaUser } from 'react-icons/fa6'
import { GoEye, GoEyeClosed } from 'react-icons/go'
import { VscHome } from 'react-icons/vsc'
import { Link, useNavigate } from 'react-router-dom'
import { loginAPI, registerAPI } from '../../services/allAPI'
import { toast } from 'react-toastify'
import { userAuthContext } from '../../context/AuthContext'

function Auth({ register }) {

  const [show, setShow] = useState(false) //created for password field eye button opening and closing
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""

  })
  const {setAuthorizedUser} = useContext(userAuthContext)
  console.log(userDetails);

  const navigate = useNavigate()

  //register
  const HandleRegister = async () => {
    const { username, email, password } = userDetails;

    if (!username || !email || !password) {
      toast.info("Fill the form Completely");
      return;
    }

    const result = await registerAPI(userDetails);
    console.log(result);

    if (result.status === 200) {
      toast.success("Registered Successfully");

      setUserDetails({
        username: "",
        email: "",
        password: ""
      });

      navigate("/login");

    } else if (result.status === 409) {

      toast.warning(result.response.data.message);

      setUserDetails({
        username: "",
        email: "",
        password: ""
      });

    } else {
      toast.error("Something Went Wrong");

      setUserDetails({
        username: "",
        email: "",
        password: ""
      });
    }
  };


  //login
  const handleLogin = async () => {
    const { email, password } = userDetails;

    if (!email || !password) {
      toast.info("Fill the form Completely");
      return;
    }

    const result = await loginAPI(userDetails);
    console.log(result);

    if (result.status === 200) {
      const user = result.data.existingUser;

      //  Store user & token
      sessionStorage.setItem("existingUser", JSON.stringify(user));
      sessionStorage.setItem("token", result.data.token);

      toast.success("Login Successfully");
      setAuthorizedUser(true)

      //  Role-based navigation
      if (user.role === "admin") {
        navigate("/admin-home");
      } else if (user.role === "clubLeader") {
        navigate("/club-home");
      } else {
        navigate("/");
      }

      //  Clear form
      setUserDetails({
        email: "",
        password: ""
      });

    } else if (result.status === 404 || result.status === 401) {
      toast.warning(result.response.data.message);
      setUserDetails({ email: "", password: "" });
    } else {
      toast.error("Something Went Wrong");
      setUserDetails({ email: "", password: "" });
    }
  };

  return (
    <>
      <div className='w-full min-h-screen flex justify-center items-center flex col bg-[url(https://as2.ftcdn.net/jpg/05/14/47/99/1000_F_514479929_C45It556lax8KhYAfZG9AbiLdoTxrXRI.jpg)] bg-cover bg-center'>
        <div className='p-10'>
          <h1 className='text-3xl font-bold text-center '>CAMPUSCONNECT</h1>
          <div className=' bg-yellow-100  text-gray-700 p-5 flex flex-col my-5 justify-center items-center'>
            <Link to={"/"}><VscHome className='text-xl me-80' /></Link>
            <div style={{ width: '100px', height: '100px' }} className=' mb-3 flex justify-center items-center'>
              <FaUser className='text-6xl text-gray-600' />
            </div>
            <h1 className='text-2xl text-gray-600'>{register ? "Register" : "Login"}</h1>

            {/* form */}

            <form action="">


              {register && <div className="my-5">

                <input
                  type="text"
                  value={userDetails.username}
                  onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })}
                  placeholder="Username"
                  className="bg-white p-2 py-2 w-full  rounded-full  mt-2 placeholder-gray-500 text-black"
                />
              </div>}
              <div className="mt-5">

                <input
                  type="text"
                  value={userDetails.email}
                  onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}

                  placeholder="Email"
                  className="bg-white p-2 py-2 w-full  rounded-full  mt-2 placeholder-gray-500 text-black"
                />
              </div>
              <div className="mt-5">
                <div className=' flex items-center'>

                  <input
                    type={show ? 'text' : 'password'}
                    placeholder="password"
                    value={userDetails.password}
                    onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}

                    className="bg-white p-2  w-full  rounded-full  mt-2 placeholder-gray-500 text-black"
                  />
                  {show ? <GoEye onClick={() => setShow(!show)} className='text-gray-500 cursor-pointer mt-2' style={{ marginLeft: '-30px' }} /> :
                    <GoEyeClosed onClick={() => setShow(!show)} className='text-gray-500 cursor-pointer mt-2' style={{ marginLeft: '-30px' }} />}
                </div>
              </div>
              <div className='mt-2'>
                <p className='text-xs text-emerald-800'>*We value your data—login with confidence</p>
              </div>
              <div className='mt-4'>
                {register ? <button onClick={HandleRegister} type='button' className='bg-yellow-800 text-white p-2 w-full rounded-full'>Register</button> :
                  <button onClick={handleLogin} type='button' className='bg-yellow-800 text-white p-2 w-full rounded-full'>Login</button>
                }
              </div>
              {/* google authentication */}
              <div className='mt-3'>
                {register ? <p>Back for more? <Link to={"/login"} className='text-emerald-700'>Login here</Link></p> :
                  <p> First time here? <Link to={"/register"} className='text-emerald-700'>Register Now</Link></p>
                }
              </div>

            </form>

          </div>

        </div>
      </div>


    </>
  )
}

export default Auth