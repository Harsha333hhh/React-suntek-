import { useForm } from "react-hook-form";
import { useState } from "react";

function RegisterForm() {

  const [users, setUsers] = useState([]);

  const {register,handleSubmit,formState: { errors }} = useForm();

  const submitForm = (data) => {
    //the date is not after 2020
    seterror("dob",{
        type:"manual",message:"the date is not after 2020"
    })
    setUsers([...users, data]);
  };

  //fiorm submission
  

  return (
    <div className="bg-whitemin-h-screen flex flex-col items-center p-6">

      <form
        onSubmit={handleSubmit(submitForm)}className="bg-rose-400 p-6 rounded-xl w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Register Form
        </h1>

        {/* First Name */}
        <div className="mb-4">
    <input type="text"placeholder="First Name"className="w-full p-2 border rounded "{...register("firstname", {required: true, minLength: 3})}/>
          {errors.firstname?.type === "required" &&
            <p className="text-red-500 text-sm">
              First name is mandatory
            </p>
          }

          {errors.firstname?.type === "minLength" &&
            <p className="text-red-500 text-sm">
              Minimum 3 characters required
            </p>
          }
        </div>

        {/* Last Name */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Last Name"
            className="w-full p-2 border rounded"
            {...register("lastname", {
              required: true,
              minLength: 3
            })}
          />

          {errors.lastname?.type === "required" &&
            <p className="text-red-500 text-sm">
              Last name is mandatory
            </p>
          }

          {errors.lastname?.type === "minLength" &&
            <p className="text-red-500 text-sm">
              Minimum 3 characters required
            </p>
          }
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            {...register("email", {
              required: true
            })}
          />

          {errors.email?.type === "required" &&
            <p className="text-red-500 text-sm">
              Email is mandatory
            </p>
          }
        </div>

        {/* DOB */}
        <div className="mb-4">
          <input
            type="date"
            className="w-full p-2 border rounded"
            {...register("dob", {
              required: true
            })}
          />

          {errors.dob?.type === "required" &&
            <p className="text-red-500 text-sm">
              Date of birth is required
            </p>
          }
        </div>

        <button
          type="submit"
          className="bg-amber-300 w-full p-2 rounded hover:bg-amber-400 transition"
        >
          Submit
        </button>

      </form>

      <h1 className="text-xl font-bold mt-8">List of Users</h1>

      <table className="border border-black mt-4">
        <thead>
          <tr>
            <th className="border px-4 py-2">First Name</th>
            <th className="border px-4 py-2">Last Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">DOB</th>
          </tr>
        </thead>
        <tbody>
          {users.map((userObj, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">{userObj.firstname}</td>
              <td className="border px-4 py-2">{userObj.lastname}</td>
              <td className="border px-4 py-2">{userObj.email}</td>
              <td className="border px-4 py-2">{userObj.dob}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default RegisterForm;