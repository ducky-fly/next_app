
import React, {Suspense} from 'react';
import Link from 'next/link';

interface Data{
    id: number,
    title: string,
    content: string,
    author: string,
    date: string,
    category: string
}

const Loading = () => {
    return (<>Loading...</>)
}

async function getData() {
  const res = await fetch('https://api.vercel.app/blog');
  return res.json();
}

const Author = async () => {
    const data = await getData();
    return data.map((item: any, index: number) => (
        <div key={index}>{item.author}</div>
    ));
}

const Page = () => {
    return (
        <>
            <Suspense fallback={<Loading />}>
                <Author />
            </Suspense>  

            <Link href="/about/giay123">
                <button> giay </button>
            </Link>
        </>
    );
}

export default Page;
