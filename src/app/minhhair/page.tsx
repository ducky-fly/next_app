"use client"
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
const Page = () => {
    const router = useRouter();
    return (
        <div>
            Minh Hair
            <Link href="/about" >about</Link>
            <Link href="/about" >
                <button>About</button>
            </Link>
            <br />
            <button onClick={()=>{router.push("../")}}>
                Click to about
            </button>
        </div>
    );
}

export default Page;

