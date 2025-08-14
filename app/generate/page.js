"use client"
import React from 'react'
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useSearchParams } from 'next/navigation';

const Generate = () => {
    const searchParams=useSearchParams()
    // const[link,setlink]=useState("")
    // const[linktext,setlinktext]=useState("")
    const [links, setlinks] = useState([{ link: "", linktext: "" }])
    const [handle, sethandle] = useState(searchParams.get('handle'))
    const [picture, setpicture] = useState("")
    const [desc, setdesc] = useState("")

    const handlechange=(index, link, linktext)=>{
        setlinks((initialLinks)=>{
            return initialLinks.map((item,i)=>{
                if(i==index){
                    return {link,linktext}
                }else{
                    return item
                }
            })
        })
    }
    const addLink = () => { 
        setlinks(links.concat([{link: "", linktext: ""}]))
    }
    const submitLinks = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "links": links,
            "handle": handle,
            "picture":picture,
            "desc":desc
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        const r = await fetch("http://localhost:3000/api/add", requestOptions)
        const result = await r.json()
        if(result.success){
            toast.success(result.message)
            setlinks([])
            setpicture("")
            sethandle("")
        }else{
            toast.error(result.message)
        }
        
        // setlink("")
        // setlinktext("")
        // setpicture("")
        // sethandle("")
    }
    return (
        <div className='bg-[#225ac0] min-h-screen grid grid-cols-2'>

            <div className='col1 flex flex-col justify-center items-center mt-20'>
                <ToastContainer />
                <div className=' flex flex-col gap-5 my-8'>
                    <h1 className='font-bold text-4xl'>Create your BitTree</h1>
                    <div className='item'>
                        <h2 className='font-semibold text-2xl'>Step 1: Claim your Handle</h2>
                        <div className='mx-4'>
                            <input value={handle || ""} onChange={e => { sethandle(e.target.value) }} className='bg-white px-4 py-2 rounded-full' type='text' placeholder='Choose a Handle' />
                        </div>
                    </div>
                    <div className='item'>
                        <h2 className='font-semibold text-2xl'>Step 2: Add Links</h2>
                        {links && links.map((item, index) => {
                            return <div key={index} className='mx-4'>
                            <input value={item.linktext||""} onChange={e=>{handlechange(index,item.link,e.target.value)}} className='bg-white px-4 py-2 mx-2 my-2 rounded-full' type='text' placeholder='Enter link text' />
                            <input value={item.link||""} onChange={e=>{handlechange(index,e.target.value,item.linktext)}} className='bg-white px-4 py-2 mx-2 my-2 rounded-full' type='text' placeholder='Enter link' />
                            
                        </div>
                        })}    
                        <button onClick={()=>addLink()} className=' w-fit my-2 p-5 py-2 mx-2 bg-slate-900 text-white font-bold rounded-3xl'>+ Add Link</button>
                    </div>
                    <div className='item'>
                        <h2 className='font-semibold text-2xl'>Step 3: Add picture and Description</h2>
                        <div className='mx-4 flex flex-col'>
                            <input   value={picture||""} onChange={e=>{setpicture(e.target.value)}} className=' bg-white px-4 py-2 mx-2 my-2 rounded-full' type='text' placeholder='Enter link to your picture' />
                            <input   value={desc||""} onChange={e=>{setdesc(e.target.value)}} className=' bg-white px-4 py-2 mx-2 my-2 rounded-full' type='text' placeholder='Enter Description' />
                            <button disabled ={picture=="" || handle=="" || links[0].linktext==""} onClick={()=>{submitLinks()}} className='disabled:bg-slate-500 w-fit my-2 p-5 py-2 mx-2 bg-slate-900 text-white font-bold rounded-3xl'>Create your BitLink</button>
                        </div>

                    </div>
                </div>

                </div>
                <div className='col2 w-full h-screen'>
                    <img src="https://assets.production.linktr.ee/auth/3462/media/banner-login-desktop.f355be949b508c58ec2d.webp" alt="Promotional Banner" className="h-full object-contain"></img>
                </div>
            </div>
            )
}

            export default Generate
