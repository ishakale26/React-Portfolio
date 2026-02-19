import React from "react";
import { useEffect,useRef ,useState} from "react";
import './Style.css';


const Home=()=>{
    const name='Isha';
    const ref=useRef(0)
    const[text,settext]=useState("")
  
    useEffect(()=>{
        
        const Intervel=setInterval(()=>{
            if(ref.current<name.length){
                ref.current++;
                settext(()=>text+name[ref.current-1])
            }
           
        },1000)
        return()=>{
            clearInterval(Intervel)
        }
       
    },[text])
   

    return(
        <>
        <div className="div1 sm:flex sm:justify-around h-screen w-screen z-0 relative overflow-x-hidden">
            <ul className="ul1">
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
               
            </ul>
            <ul className="ul2">
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
            </ul>
            <div className=" absolute h-[300px] mt-[250px]  flex items-center justify-center flex-col ml-[100px]" >
                <div className=" backdrop-blur  h-500px mt-[40px] text-white  sm:px-16 px-5 ">
                <h1 className="font-extrabold sm:text-8xl text-6xl max-w-4xl ml-[50px]">Hello ,  I   Am <span className="text-yellow-500">{text}</span></h1>
                <p className="mt-5 text-2xl">A career is a portfolio of projects that teach me new skills,gain new expertise.</p>
                </div>
            </div>
        </div>
        </>
    )
}
export default Home