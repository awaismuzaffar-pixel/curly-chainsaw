const API_KEY = AIzaSyCJ97Z7wu9Z_rWvLxvh0JNbXhB1Y3jm_7k; // paste here
const BASE_URL = "https://www.googleapis.com/youtube/v3";

export async function fetchVideos(query) {
  const res = await fetch(
    `${BASE_URL}/search?part=snippet&q=${query}&type=video&maxResults=12&key=${API_KEY}`
  );
  const data = await res.json();
  return data.items;
}
