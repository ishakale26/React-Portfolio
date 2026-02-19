import React from "react";
import { skills ,tools ,languages} from "../Constant";
import './Style.css'


const SkillCard=({city})=>{
    return(
        <>
         <div className="sm:w-[250px] w-full  hover:border-double hover:border-4 hover:border-sky-500 rounded-lg">
        <div className="w-full p-[1px] rounded-[20px] ">
        <div className="  rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col "
        style={{ background: '#151030' }}>
      
            <img src={city.icon} alt="" className="w-32 h-32 hover:rotate-90 hover:duration-1000"/>
            <h1 className='text-white text-[20px] font-bold text-center'>{city.tittle}</h1>
        </div>
        </div>
        </div>
        </>
    )
}
const ToolCard=({Tool})=>{
return(
    <>
<div className="sm:w-[250px] w-full hover:border-double hover:border-4 hover:border-sky-500 rounded-lg">
    <div className="w-full p-[1px] rounded-[20px]">
        <div className="rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col "
        style={{background:'#151030'}}>
            
            <img src={Tool.icon} alt="" className="w-32 h-32 hover:rotate-90 hover:duration-1000" />
            <h1 className="text-white text-[20px] font-bold text-center">{Tool.tittle}</h1>
        </div>
    </div>
</div>
    </>
)
}
const LanguageCard=({Language})=>{
    return(
        <>
        <div className="sm:w-[250px] w-full hover:border-double hover:border-4 hover:border-sky-500 rounded-lg">
            <div className="w-full p-[1px] rounded-[20px]">
                <div className="rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col "
                style={{background:'#151030'}}>
                    <img src={Language.icon} alt="" className="w-32 h-32 hover:rotate-90 hover:duration-1000"/>
                    <h1 className="text-white text-[20px] font-bold text-center">{Language.tittle}</h1>
                </div>
            </div>  
        </div>
        </>
    )
}
const About=()=>{


  
    return(
        <>
<div>
    <div className="div2 h-full w-full text-white sm:flex sm:justify-around py-12 mt-8 overflow-x-hidden">
        <div className="flex flex-col justify-around max-w-5xl">

           <div className="sm:px-16 px-2">
         <h2 className="text-4xl sm:text-5xl font-extrabold mt-2">Introduction</h2>
         <p className='mt-3 mb-6 text-[17px] max-w-4xl leading-[30px]'>Hello, 👨‍💻 I am Isha Kale, a tech enthusiast, pursuing BCA at the International Institute of Professional Studies, Renaissance University, Indore.🚀
            <br />
            ✍️ My interest is in learning and acquiring knowledge and to implemented it with wide and creative perspective to bring out different vision and new ideas. I feel myself proficient in optimizing, testing and debugging applications. Problem-solving is my utmost interest.
         </p>

        
            </div>
            <br /><br />
            <h5 className="sm:px-16 px-2 text-3xl font-bold mt-2 ml-4 hover:underline hover:decoration-wavy">Skills</h5>

<div className='mt-8 flex justify-center flex-wrap gap-7'>
    {skills.map((skill)=>(
<SkillCard city={skill}/>
    ))}
</div> 

<br /><br />
<h5 className=" sm:px-16 px-2 font-bold text-3xl mt-2 ml-4 hover:underline hover:decoration-wavy">Tools</h5>
<div className="mt-8 flex justify-center flex-wrap gap-7">
   {tools.map((tool)=>(
    <ToolCard Tool={tool}/>
   ))
   }

</div>
<br /><br />
<h5 className=" sm:px-16 px-2 font-bold text-3xl mt-2 ml-4 hover:underline hover:decoration-wavy">Languages</h5>
<div className="mt-8 flex justify-center flex-wrap gap-7">
    {languages.map((lang)=>(
<LanguageCard Language={lang}/>
    ))}
</div>
        </div>
    </div>
        
        


</div>
       
        </>
    )
}
export default About