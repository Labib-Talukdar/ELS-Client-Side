import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const CourseDetails = () => {

    const {id} =useParams();

    const [course,setCourse] = useState({});
    const [videos,setVideos] =  useState([])

    useEffect(()=> {
        fetch(`http://localhost:5000/courses/${id}`)
        .then(res => res.json())
        .then(data => setCourse(data))
    },[id]);

    useEffect(() => {
        fetch(`http://localhost:5000/videos/${id}`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            setVideos(data)
        });
    }, [id])


    return (
        <div>
            <h1 className='text-3xl font-bold'>{course.subjectName}</h1>
            <p>{course.subjectCode}</p>
            <p>{course.description}</p>
            <Link to={`/teacher/courses/${id}/add-video`}>
            <button>
                Add Video
            </button>
            </Link>

            <div className='mt-10'>
                <h2 className='text-2xl font-bold'>Videos</h2>


                {
                    videos.map(video => (
                        <div key={video._id} className='border p-4 rounded mt-4'>
                            <p>ID: {video._id}</p>
                            <p>Title: {video.title}</p>
                            <h3>{video.title}</h3>

                            <p>
                                Chapter: {video.chapter}
                            </p>
                          
                            <Link to={`/teacher/video/${video._id}`}>
                                <button className='btn btn-primary'>
                                    Watch Video
                                </button>
                            </Link>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default CourseDetails;