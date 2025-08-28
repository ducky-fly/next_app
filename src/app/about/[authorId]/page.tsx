"use client";
import React from 'react';
import { useParams  } from "next/navigation";



const Page = () => {
    const param = useParams()
    
    return (
        <div>
            {param.authorId}
        </div>
    );
}

export default Page;
