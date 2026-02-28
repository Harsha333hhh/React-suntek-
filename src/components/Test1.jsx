function Test1(props){ // {message:""}. // props is the naming convention and it is not pre defined and we can use any name instead of props but it is recommended to use props as it is the naming convention
    return (
        <div className="bg-amber-200 text-center m-11"> 
            <h1 className="text-4xl text-red-600">{props.message}</h1>
        </div>  

    )
}
export default Test1;