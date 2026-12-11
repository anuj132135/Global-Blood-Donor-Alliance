import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import "../Pages/UserReg.css";
import bloodbankApi from "../api/bloodbankApi";

function BloodbankLogin() {

     const navigate = useNavigate();
    
      const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors, isSubmitting },
      } = useForm();
    
      const onSubmit = async (data) => {
        try {
          const response = await bloodbankApi.post("/login-bloodbank", data);
          localStorage.setItem("role",response.data.role);
          alert(response.data.message)
          reset();
          navigate('/');
        } catch (error) {
          alert(error.response?.data?.message || "Something went wrong");
        }
      };

  return (
    <div className="form relative z-10 p-8 w-full rounded-xl bg-[var(--bg-box-color)] ">
          <h1 className="customFont text-3xl lg:text-4xl ">
            <img src="\logo.png" alt="Logo" className="w-15 mr-4 my-4 lg:hidden" />
            Welcome Back
          </h1>
          <p className="my-4">
           Sign in to your blood bank account to manage blood inventory, fulfill blood requests, connect with donors, and coordinate with hospitals.
          </p>
          <form
            className="flex flex-col gap-4"
            method="POST"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="lg:grid lg:grid-cols-1">
              <div>
                <label htmlFor="email-or-mobile">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Enter blood bank email"
                  id="email-or-mobile"
                  {...register("email", { required: "This field is required"})}
                />
                {errors.email && (
                  <small className="text-red-400 my-1">
                    {errors.email.message}
                  </small>
                )}
              </div>
            </div>
            
            <div className="lg:grid lg:grid-cols-1">
              <div>
                <label htmlFor="password">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  id="password"
                  {...register("password", { required: true })}
                />
                {errors.password && (
                  <small className="text-red-400 my-1">
                    This field is required
                  </small>
                )}
              </div>
            </div>
            
            <input type={isSubmitting ? "disable" : "submit"} className=" w-full bg-[var(--primary-color)] my-4 py-6 font-bold text-md" value={isSubmitting ? "Submitting..." : "Sign In"}/> 
            <a href="" className="text-center text-red-500">Forgot Password?</a>
            <p className="text-center">
              Don't have an account? &nbsp;
              <Link to="/registration" className="text-[var(--primary-color)]">
                Create Account
              </Link>
            </p>
          </form>
        </div>
  )
}

export default BloodbankLogin