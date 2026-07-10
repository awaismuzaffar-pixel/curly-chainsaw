import React from "react";

const VideoPlayer = ({ videoId }) =>{
    if (!videoId) return null;

    return (
        <div className="video-player"> {/* Container for video player */}
            <iframe
                width="100%"//
                height="500"
                src={`https://youtube.com/embed/${videoId}`}
                title="Youtube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                ></iframe>
        </div>
    );

};

export default VideoPlayer;
