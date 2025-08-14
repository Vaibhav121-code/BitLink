"use client"
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router=useRouter()
  const createTree=()=>{
    router.push(`/generate?handle=${text}`)
  }
  const[text,setText]=useState("bittr.ee/")
  return (
    <main>
      <section className="bg-[#254f1a] min-h-[100vh] grid grid-cols-2">
        <div className=" flex justify-center flex-col ml-[10vw] gap-4">
          <p className="text-yellow-300 font-bold text-7xl">Everything you </p>
          <p className="text-yellow-300 font-bold text-7xl"> are. In one,</p>
          <p className="text-yellow-300 font-bold text-7xl"> simple link in bio.</p>
          <p className="text-white text-xl my-4">Join 70M+ people using Linktree for their link in bio. One link to help you share
            everything you create, curate and sell from your Instagram, TikTok, Twitter, 
            YouTube and other social media profiles.</p>
            <div className="flex gap-2">
              <input value={text} onChange={(e)=>setText(e.target.value)} className=" bg-white px-2 py-2 focus:outline-green-800 rounded-md" type="text" placeholder="Enter your Handle"/>
              <button onClick={()=>createTree()}className="bg-pink-300 rounded-full px-4 py-4 font-bold">Claim your bitTree</button>
            </div>
        </div>
         <div className="flex items-center justify-center flex-col mr-[10vw] gap-4">
          <img src="home.png" className="mt-25 ml-20"/>
         </div>
      </section>
    </main>
  );
}
