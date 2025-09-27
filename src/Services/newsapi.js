import axios from "axios";

const api_key="209a8b98128d47aebdb2b5fd34384e43"
const topHeadlinesURL= `https://newsapi.org/v2/top-headlines?country=us&apiKey=${api_key}`

// Get all headlines
export async function getAllHeadlines(){
  try {
    const response = await axios.get(topHeadlinesURL);
    return response.data.articles;
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
} 
