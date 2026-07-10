const API_KEY = "AIzaSyBiU9-DiIwhzPbcsY687WXfyVID_9yNuiY";
const BASE_URL = "https://www.googleapis.com/youtube/v3";

export async function fetchVideos(query, pageToken ) {
  let url = `${BASE_URL}/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=20&key=${API_KEY}`;
  
  if (pageToken){
    url += `&pageToken=${pageToken}`;
  }
  const res = await fetch(url);
  const data = await res.json();    
    if (!res.ok) {
        throw new Error(`YouTube API error: ${res.status} ${res.statusText}`);
    }

    return data; 
}
