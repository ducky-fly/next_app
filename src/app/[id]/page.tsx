"use client";
import React from 'react';
import { useParams  } from "next/navigation";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
const Page = () => {
    const params = useParams();
    const router = useRouter();
    const handleClick = () => {
        router.push("/")
    }
    return (
        <div>
            {/* productId: {params.id} 
            <Link href="/">
                <button>
                    Trang Chu
                </button>
            </Link>
            <br />
            <button onClick={handleClick}>
                Quay ve trang chu
            </button>
             */}
        </div>
    );
}

export default Page;
