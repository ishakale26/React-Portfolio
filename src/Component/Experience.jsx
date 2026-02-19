import React from "react";
import { education } from '../Constant'
import './Style.css';

const Experience = () => {


    return (
        <>
            <div className="div4 w-screen  text-white h-screen   py-16">
                <h2 className="text-4xl text-pink-300 sm:text-5xl font-extrabold text-center m-6">Education</h2>
                <div className="flex gap-8 flex-wrap  justify-center">
                    {education.map((ed, index) => (
                        <div key={index} className="bg-gray-800 p-6 rounded-lg w-2/4">
                            {/* index element ki unique key provide krta hai */}
                            <div className="flex space-x-16">

                                <img src={ed.Logo} alt="" className="h-36 w-36 " />
                                <div>
                                    <h1 className="text-2xl font-extrabold">{ed.Organization}</h1>
                                    <h1 className="text-2xl font-extrabold">{ed.Field}</h1>
                                    <h1 className="text-xl text-blue-400">{ed.Course}</h1>
                                    <h1 className="text-xl text-blue-400">{ed.Duration}</h1>
                                    <h1 className="text-xl text-blue-400">{ed.Grade}</h1>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
export default Experience