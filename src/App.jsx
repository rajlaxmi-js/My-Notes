import React, { useState } from 'react'

const App = () => {
    const submithandler=(e)=>{
        e.preventDefault()
        console.log(title,details)
        const Alltask=[...task];
        setTitle('')
        setDetails('')
        Alltask.push({title,details})
        setask(Alltask)
        
    }
    const Deletenote=(idx)=>{
const Alltask=[...task];
Alltask.splice(idx,1)
setask(Alltask)
    }
    const[title,setTitle]=useState()
    const[details,setDetails]= useState()
    const[task,setask]=useState([])

  return (
    <div className="min-h-screen text-white bg-cover bg-center flex flex-col lg:flex-row"
      style={{
        backgroundImage:
          "url('https://png.pngtree.com/background/20230424/original/pngtree-dark-image-of-a-female-writing-with-glasses-picture-image_2456014.jpg')",
      }}>

      <form onSubmit={(e)=>{
        submithandler(e)
      }}
className='flex gap-4 items-start flex-col p-10 lg:w-1/2 '>
         <h1 className='text-3xl font-bold '>My Notes</h1>

        {/* first input */}

<input value ={title}
onChange={(e)=>{
    setTitle(e.target.value)
}} type="text" placeholder='Enter your task' 
 className='px-5 font-medium outline-none py-2 w-full border-2 rounded '/>
{/* detailed input */}

<textarea onChange={(e)=>{
    setDetails(e.target.value)
}} value={details}className='px-5 font-medium  h-32 w-full flex-row flex py-2 border-2 rounded outline-none' placeholder='Enter details' name=''id=''/>
<button className='bg-white w-full active:bg-teal-500 scale-95 text-black px-5 py-2 rounded'>Add Note</button>


</form>
<div className='p-10 lg:w-1/2 lg:border-l-2'>
<h1 className='text-2xl font-bold mb-4'>Recent Notes</h1>
<div className='flex flex-wrap gap-5 items-start  justify-start overflow-auto h-full'>
{task.map(function(elem,idx){
    return <div  key ={idx} className='h-52 w-40 rounded-xl flex justify-between flex-col items-start relative bg-cover  py-8 px-4 bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH2jD4jHXqii8nhc6QYUx7CM23J4mLa4ssYw&s")]'>
       <div>
         <h3 className='leading-text font-bold text-black'>{elem.title}</h3>
        <p className='mt-2 leading-tight font-medium text-gray-500'>{elem.details}</p>
       </div>
       <button onClick={()=>{
        Deletenote(idx)
       }}className='bg-red-400  cusrsor-pointer active:scale-95 w-full text-white text-xs py-1 rounded font-bold '>Delete Note</button>
    </div>
})}
        
</div>
    
      </div>
    </div>
    
  )
}

export default App
