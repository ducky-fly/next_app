"use client"
import { useParams } from 'next/navigation';
import React from 'react';

interface Post {
    postId: number,
    author: string,
    content: string
}

interface ErrorMessage {
    message: string
}

interface PostProps {
  post: Post;
}

const Loading = () => {


    return(
        <>Loading</>
    )
}

const Post = (props:PostProps) => {
    return(
        <>
            <div className=' bg-amber-300 flex flex-col gap-1.5'>
                    <div>author: {props.post.author}</div>
                    <div>content: {props.post.content}</div>
            </div>
        </>
    )
}


const Page = () => {
    const param = useParams();
    const [post,setPost] = React.useState<Post|null>(null);
    const [loading, setLoading] = React.useState(false);

    React.useEffect(()=>{
        console.log(post);  
    },[post])

    const handleClick = () => {
        fetch("http://localhost:8000/getPost",{
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ postId: param.postId }),
        }).then((res)=>{return res.json()}).then((data)=>{setPost(data)})
    }

    return (
        <div>
            get Post : {param.postId}
            <br />
            {/* <button onClick={handleClick}>GET</button> */}
            <br />
            {post?(<><Post post={post} /></>):(<><Loading/></>)} 
        </div>
    );
}

export default Page;
