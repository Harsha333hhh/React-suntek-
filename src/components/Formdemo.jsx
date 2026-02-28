import {useForm} from 'react-hook-form'
function FormDemo(){
    const {register,handleSubmit,formState:{errors}}=useForm()

    const submitForm=(obj)=>{
        console.log(obj)
    }
    return(
        <div className='bg-blue-100' onSubmit={handleSubmit(submitForm)}>
            <h1>Form</h1>
            <form>
                <div>
                    <input type="text" {...register("username",{required:true,minLength:3})} placeholder="username" className='bg-amber-50'/>username
                {
                    errors.username?.type==="required" && <p className='text-rose-500'>username required </p>
                }{
                    errors.username?.type==="minlength" && <p className='text-rose-500'>min username length is 3</p>
                }
                </div>
                <div>
                    <input type="email" {...register("email",{required:true,minLength:10})}  placeholder='email' className='bg-amber-300'/>password
                {
                    errors.email?.type==="required" && <p className='text-rose-500'>email required </p>
                }
                </div>
                <button type="submit" className='bg-fuchsia-100'>submit form</button>
            </form>
            
        </div>
    )
}
export default FormDemo;