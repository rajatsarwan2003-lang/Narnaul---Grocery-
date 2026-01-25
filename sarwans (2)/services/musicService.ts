
export class MusicService {
  private HF_API_URL = "https://api-inference.huggingface.co/models/facebook/musicgen-small";
  
  // NOTE: Replace with your Hugging Face Access Token if required, though public models might work.
  private HF_TOKEN = ""; 

  async generateMusic(prompt: string): Promise<string> {
    try {
      const response = await fetch(this.HF_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": this.HF_TOKEN ? `Bearer ${this.HF_TOKEN}` : "",
        },
        body: JSON.stringify({ inputs: prompt }),
      });

      if (!response.ok) throw new Error("Failed to generate music");

      const blob = await response.blob();
      return URL.createObjectURL(blob);
    } catch (error) {
      console.error("Music generation error:", error);
      throw error;
    }
  }
}

export const musicService = new MusicService();
