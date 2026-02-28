function Taskslist({tasks}) {
  return (
<div>
    <h1>Taskslist</h1>

    {
        tasks.length === 0 ? (
            <img src="https://m.media-amazon.com/images/I/51WLLO95EmL._AC_SY400_.jpg"></img>
        ) : (
            tasks.map((taskObj, index) => (
                <p className='text-2xl' key={index}>{taskObj.taskName}</p>
            ))
        )
    }

</div>
)}
export default Taskslist