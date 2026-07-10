// Import React hooks for state and lifecycle
import { useEffect, useState } from "react";
// Import the fetchVideos function to call YouTube API
import { fetchVideos } from "../api/youtube";
// Import the VideoPlayer component to play selected videos
import VideoPlayer from "./VideoPlayer";
// Import CSS for styling
import "./VideoGrid.css";

const VideoGrid = ({ category }) => {
  // State to store the list of videos
  const [videos, setVideos] = useState([]);
  // State to store the pagination token for loading more videos
  const [nextPageToken, setNextPageToken] = useState("");
  // State to track whether data is loading
  const [loading, setLoading] = useState(false);
  // State to track which video is currently selected (clicked)
  const [selectedVideo, setSelectedVideo] = useState(null);

  // useEffect runs once when the component mounts
  useEffect(() => {
    setLoading(true); // Show loading state
    let query = "reactjs";
    if (category === "trending") query= "trending";
    if (category === "subscriptions") query = "react tutorials";
    if (category === "library") query = "saved videos";

    fetchVideos(query).then((data) => {
      console.log("Full API response:", data); // Debug: log full API response
      setVideos(data.items || []); // Save video items into state
      setNextPageToken(data.nextPageToken || ""); // Save pagination token
      setLoading(false); // Stop loading state
    });
  }, [category]); // Empty dependency array = run only once

  // Function to load more videos when "Load More" button is clicked
  const loadMore = () => {
    if (!nextPageToken) return; // If no token, stop
    setLoading(true); // Show loading state
    fetchVideos(category, nextPageToken).then((data) => {
      setVideos((prev) => [...prev, ...(data.items || [])]); // Append new videos
      setNextPageToken(data.nextPageToken || ""); // Update token
      setLoading(false); // Stop loading state
    });
  };

  // Render the component
  return (
    <div className="video-grid">
      {/* If a video is selected, show the VideoPlayer at the top */}
      {selectedVideo && <VideoPlayer videoId={selectedVideo} />}

      {/* Show loading message if videos are being fetched */}
      {loading && videos.length === 0 && (
        <p className="loading">Loading videos...</p>
      )}

      {/* Show fallback if no videos are available */}
      {videos.length === 0 && !loading && (
        <p className="no-video">No videos available</p>
      )}

      {/* Render each video card */}
      {videos.map((video) => {
        // Extract videoId safely from the id object
        const videoId =
          video.id?.videoId || video.id?.channelId || video.id?.playlistId;
        if (!video.snippet) return null; // Skip if snippet is missing

        return (
          <div
            key={videoId} // Unique key for React rendering
            className="video-card" // CSS class for styling
            onClick={() => setSelectedVideo(videoId)} // When clicked, set selected video
          >
            <img
              src={video.snippet.thumbnails?.medium?.url} // Thumbnail image
              alt={video.snippet.title} // Accessibility: alt text
              className="thumbnail" // CSS class for styling
            />
            <h3 className="title">{video.snippet.title}</h3> {/* Video title */}
          </div>
        );
      })}

      {/* Show Load More button if more videos are available */}
      {nextPageToken && !loading && (
        <button className="load-more" onClick={loadMore}>
          Load More
        </button>
      )}
    </div>
  );
};

// Export the VideoGrid component so it can be used in App.jsx
export default VideoGrid;
