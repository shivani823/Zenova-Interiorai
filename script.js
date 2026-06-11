const API_KEY = "sk-PzUAcieBgmnuIQffqrOm5FOVjBuNVpTWl91zvTxvXvJITf4a";

async function generateImage() {

  const prompt = document.getElementById("prompt").value;

  const outputImage = document.getElementById("outputImage");

  if (!prompt) {
    alert("Enter prompt");
    return;
  }

  // Loading GIF
  outputImage.src =
    "https://i.gifer.com/ZZ5H.gif";

  try {

    const response = await fetch(
      "https://api.stability.ai/v2beta/stable-image/generate/core",
      {

        method: "POST",

        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Accept": "image/*"
        },

        body: (() => {
          const formData = new FormData();

          formData.append(
            "prompt",
            `Modern luxury interior design of ${prompt}`
          );

          formData.append(
            "output_format",
            "jpeg"
          );

          return formData;
        })()

      }
    );

    if (!response.ok) {
      throw new Error("Failed to generate image");
    }

    // Convert response to image blob
    const imageBlob = await response.blob();

    // Create local image URL
    const imageUrl = URL.createObjectURL(imageBlob);

    // Show generated image
    outputImage.src = imageUrl;

  }

  catch (error) {

    console.log(error);

    alert("Error generating image");
  }

}


