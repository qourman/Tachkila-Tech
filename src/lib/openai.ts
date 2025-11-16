/**
 * OpenAI API service for DALL-E 3 image generation
 */

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const OPENAI_API_BASE = "https://api.openai.com/v1";

export interface GenerateImageOptions {
  prompt: string;
  size?: "1024x1024" | "1792x1024" | "1024x1792";
  quality?: "standard" | "hd";
  n?: number;
}

export interface GeneratedImage {
  url: string;
  revised_prompt?: string;
}

/**
 * Generates an image using DALL-E 3 based on the uploaded image and a prompt
 * 
 * @param imageFile - The uploaded image file
 * @param prompt - Optional text prompt to guide the transformation
 * @returns The generated image URL and metadata
 */
export async function generateImageWithDALLE3(
  imageFile: File,
  prompt?: string
): Promise<{ url: string; revisedPrompt?: string; title: string }> {
  if (!OPENAI_API_KEY) {
    throw new Error(
      "OpenAI API key is not configured. Please set VITE_OPENAI_API_KEY in your .env file."
    );
  }

  // For DALL-E 3, we need to create a text prompt based on the image
  // Since DALL-E 3 doesn't support image-to-image directly, we'll use vision API
  // to analyze the image and generate a descriptive prompt, then use DALL-E 3
  
  try {
    // Step 1: Analyze the image using GPT-4 Vision to create a descriptive prompt
    const imageBase64 = await fileToBase64(imageFile);
    
    const visionResponse = await fetch(`${OPENAI_API_BASE}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Analyze this image of a traditional craft/artisan work. Describe it in detail in Arabic, focusing on:
- The type of craft (pottery, textiles, jewelry, etc.)
- Colors and patterns
- Traditional elements and cultural significance
- Style and technique
Then create a prompt for DALL-E 3 to generate a modern digital design inspired by this traditional craft. The prompt should be in Arabic and describe a digital, modern interpretation that preserves the cultural essence.`,
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:${imageFile.type};base64,${imageBase64}`,
                },
              },
            ],
          },
        ],
        max_tokens: 300,
      }),
    });

    if (!visionResponse.ok) {
      const error = await visionResponse.json();
      throw new Error(error.error?.message || "Failed to analyze image");
    }

    const visionData = await visionResponse.json();
    const dallePrompt = visionData.choices[0]?.message?.content || 
      (prompt || "تصميم رقمي حديث مستوحى من الحرف التقليدية الصحراوية");

    // Step 2: Generate image using DALL-E 3
    const imageResponse = await fetch(`${OPENAI_API_BASE}/images/generations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt: dallePrompt,
        size: "1024x1024",
        quality: "standard",
        n: 1,
      }),
    });

    if (!imageResponse.ok) {
      const error = await imageResponse.json();
      throw new Error(error.error?.message || "Failed to generate image");
    }

    const imageData = await imageResponse.json();
    const generatedImage = imageData.data[0];

    // Extract title from the prompt (first sentence or first 50 characters)
    const title = extractTitle(dallePrompt);

    return {
      url: generatedImage.url,
      revisedPrompt: generatedImage.revised_prompt,
      title: title,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unexpected error occurred during image generation");
  }
}

/**
 * Converts a File to base64 string
 */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix
      const base64 = result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Extracts a title from the prompt text
 */
function extractTitle(prompt: string): string {
  // Remove common prefixes and clean up
  let title = prompt.trim();
  
  // Take first sentence or first 50 characters
  const firstSentence = title.split(/[.!?。]/)[0];
  if (firstSentence.length > 10 && firstSentence.length < 60) {
    title = firstSentence.trim();
  } else {
    title = title.substring(0, 50).trim();
    if (title.length < title.length) {
      title += "...";
    }
  }
  
  return title || "تصميم رقمي مستوحى من الحرف التقليدية";
}

