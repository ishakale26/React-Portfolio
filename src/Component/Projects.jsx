import React from "react";
import { projects } from "../Project";
import { Link } from "react-router-dom";
import './Style.css'

const Pro=({detail})=>{
    return(
<>
<div className="sm:w-[550px]  h-[500px]">
    <div className="w-[800px] p-[1px] rounded-[20px] border border-white">
        <div className="  rounded-[20px] py-5 px-12 min-h-[500px] flex  items-center flex-col w-[800px] border border-blue-500    "
        style={{ background: 'pink' }}>
            <img className="w-[500px] h-[300px]" src={detail.Image} alt="" />
            <h1 className='text-purple-600 text-[20px] font-bold text-center '>{detail.Name}</h1>
            <p className='text-purple-400 text-[20px]  text-center'>{detail.Info}</p>
            <h1 className='text-purple-950 text-[20px] font-bold text-center mt-[10px]'>{detail.Tech}</h1>
<button className="text-white rounded-lg border border-y-yellow-100 text-center w-[100px]"><a href={detail.Link}>Github</a></button>

        </div>
    </div>
</div>
</>
    )
}
const Projects=()=>{
    const P = projects.map((project)=>{
        return(
            <Pro detail={project}/>
            
        )})
        
    
    return( 
        <>
       <div className="div3 h-screen w-screen absolute flex   items-center  flex-col">
       
        <h1 className="text-2xl  font-extrabold text-white mt-[100px]">
            Projects
        </h1>
       
<div  className='mt-8 mr-[70px] flex justify-center flex-wrap gap-7  h-[600px] '>
    {P}
</div>
       </div>
        </>
    )
}

export default Projects