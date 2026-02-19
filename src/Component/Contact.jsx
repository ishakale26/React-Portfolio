import React from "react";
import emailjs from "@emailjs/browser";
import { EMAIL_SERVICE_ID,EMAIL_TEMPLATE_ID,EMAIL_PUBLIC_KEY } from "../Constant";
import { useState,useRef} from "react";
import './Style.css';

const Contact=()=>{
	const [loading,setloading]=useState(false)
	const formRef = useRef();
	const [form,setform]=useState({
		name:'',
		email:'',
		message:'',

	})
	const [error,seterror]=useState(null);
	const[success,setsuccess]=useState(false);


	
	const handleChange = (e) => {
		const { target } = e;
		const { name, value } = target;

		setform({
			...form,
			[name]: value,
		});
	};

	const handleSubmit=(e)=>{
e.preventDefault();
setloading(true);
seterror(false);
setsuccess(false);

// remove white space we use trim function
const username=form.name.trim();
const useremail=form.email.trim();
const usermessage=form.message.trim();

if(username===''||useremail===''||usermessage===''){
seterror("All feilds are required")
	setloading(false)
	return;
}

emailjs.send(
	
	EMAIL_SERVICE_ID,
	EMAIL_TEMPLATE_ID,
	{
		from_name:username,
		to_name:"Isha",
		message:usermessage,
		reply_to:useremail,
	},
	EMAIL_PUBLIC_KEY,
)
.then(()=>{
	setloading(false);
	setsuccess(true);
	setform({
		name:'',
		email:'',
		messagee:'',
})
}),

(error)=>{
seterror("Something went wrong,Please try again later");
setloading(false);
console.log(error);

}
	}
return(
    <>
    <div className='relative z-0 div5 w-screen h-screen mt-12'>
        <div className='text-white contact overflow-x-hidden pt-12 mt-8 ' id='contact'>
            <div className='z-10 w-full sm:w-[650px] m-auto p-8 rounded-2xl'>
                <p className='font-light'>REACH TO ME</p>
                <h1 className='text-5xl font-extrabold mt-2 bg-clip-text text-transparent bg-gradient-to-r from-gray-500 to-pink-500'>CONTACT..</h1>
                
				<form onSubmit={handleSubmit}>
                    <label htmlFor="" className='flex flex-col'>
                        <span className=' font-medium mb-4'>Your Name</span>
                        <input
						                             type='text'
														name='name'
														value={form.name}
														onChange={handleChange}
														placeholder="Enter your name"
														className='py-4 px-6 rounded-lg outline-none border-none font-medium bg-gray-900'
														required/>
								</label>

                    <label htmlFor="" className='flex flex-col'>
                        <span className=' font-medium mb-4'>Your Email</span>
                        <input 
						type='email'
														name='email'
														value={form.email}
														onChange={handleChange}
														placeholder="Enter your email"
														className='py-4 px-6 rounded-lg outline-none border-none font-medium bg-gray-900'
														required/>
							</label>

                    <label htmlFor="" className='flex flex-col'>
                        <span className=' font-medium mb-4'>Your Message</span>
                        <textarea
								rows={7}
								name='message'
								value={form.message}
								onChange={handleChange}
								placeholder='Do you have anything to say?'
								className='py-4 px-6 rounded-lg outline-none border-none font-medium bg-gray-900'
							           	required
							/>
                    </label>

<button type="submit" className='pt-3 px-8 pb-3 rounded-xl outline-none w-fit font-bold shadow-md bg-gray-900 mt-[10px]'>
	{loading? 'Sending...':'Send'}
</button>
{error && <p className="text-red-500 mt-4">{error}</p>}
{success && <p className="text-green-500 mt-4">Message sent successfully</p>}
                </form>
            </div>
        </div>
    </div>
    </>
)
}
export default Contact