// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';

// const WatchVideo = () => {

//     const {id} = useParams();
//     const [video, setVideo] = useState({})

//     useEffect(() => {
//         fetch(`http://localhost:5000/video/${id}`)
//         .then(res => res.json())
//         .then(data => setVideo(data))
//     },[id])

//     return (
//         <div>
//             <h1>{video.title}</h1>

//             <p>{video.chapter}</p>
//             <a href={video.videoUrl} target='_blank' rel="noreferrer">
//                 Open Video
//             </a>
//         </div>
//     );
// };

// export default WatchVideo;












import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const WatchVideo = () => {
    const { id } = useParams();
    const [video, setVideo] = useState({});

    useEffect(() => {
        fetch(`http://localhost:5000/video/${id}`)
            .then(res => res.json())
            .then(data => setVideo(data));
    }, [id]);

    // YouTube URL থেকে embed URL বানাও
    const getEmbedUrl = (url) => {
        if (!url) return '';
        const videoId = url.split('v=')[1]?.split('&')[0];
        return `https://www.youtube.com/embed/${videoId}`;
    };

    return (
        <div>
            <h1>{video.title}</h1>
            <p>{video.chapter}</p>

            {video.videoUrl && (
                <iframe
                    width="100%"
                    height="450"
                    src={getEmbedUrl(video.videoUrl)}
                    title={video.title}
                    frameBorder="0"
                    allowFullScreen
                />
            )}
        </div>
    );
};

export default WatchVideo;