"use client"
import React, { Suspense } from "react";
import Image from "next/image";
import Corgi from "@/assets/corgi.png";

type data = {
  ten:string,
  tuoi:number
}

const Loading = ()=>{


  return <>Loading</>
}

export default function Home() {
  const [data,setData] = React.useState<data|undefined>()
  return (
    <>
      
        <button onClick={()=>{setData({ten:"Loi",tuoi:21})}}>Click</button>
        <br />
        {/* {data?<>{data?.ten}</>:<>Loading</>} */}
        <Suspense fallback={<Loading />}>
          <>{data?.ten}</>
        </Suspense>

        <img  src="https://kokopet.vn/wp-content/uploads/2025/03/Thiet-ke-chua-co-ten-12-1-1024x682.png" alt="corgi"/>
        <Image width={500} height={500}  src="https://kokopet.vn/wp-content/uploads/2025/03/Thiet-ke-chua-co-ten-12-1-1024x682.png" alt="corgi" />
    </>
  );
}
