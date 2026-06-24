import React from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';

const AddVideo = () => {

    const {register,handleSubmit} = useForm();
    const {id} = useParams();


    const onSubmit = async(data) => {
        const videoData = {
            ...data, 
            courseId: id
        };

        const res = await fetch("http://localhost:5000/videos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }, 

            body: JSON.stringify(videoData)
        });

        const result = await res.json();
        console.log(result)
    }

    return (
        <div>
            <h1>Add Video</h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <input type='text' placeholder='Video title' {...register("title")}>
                </input>
                <input type="text" placeholder='Chapter Name' {...register("chapter")}/>
                <input type="text" placeholder='YouTube URL' {...register("videoUrl")}/>

                <button>
                    Save Video
                </button>
            </form>
        </div>
    );
};

export default AddVideo;