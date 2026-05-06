const videosContainer = document.getElementById("videosContainer");

const API_URL =
  "https://api.freeapi.app/api/v1/public/youtube/videos";

async function fetchVideos() {

  try {

    const response = await fetch(API_URL);

    const result = await response.json();

    const videos = result.data.data;

    videosContainer.innerHTML = "";

    videos.forEach((video) => {

      const videoData = video.items;

      const thumbnail =
        videoData.snippet.thumbnails.high.url;

      const title =
        videoData.snippet.title;

      const channelName =
        videoData.snippet.channelTitle;

      const publishedAt =
        new Date(videoData.snippet.publishedAt)
          .toDateString();

      const card = document.createElement("div");

      card.className =
        "bg-[#1f1f1f] rounded-xl overflow-hidden hover:scale-105 transition duration-300 cursor-pointer";

      card.innerHTML = `
      
        <img
          src="${thumbnail}"
          alt="${title}"
          class="w-full h-[200px] object-cover"
        />

        <div class="p-4">

          <h2 class="font-semibold text-lg line-clamp-2">
            ${title}
          </h2>

          <p class="text-gray-400 mt-2">
            ${channelName}
          </p>

          <p class="text-gray-500 text-sm mt-1">
            ${publishedAt}
          </p>

        </div>
      `;

      videosContainer.appendChild(card);
    });

  } catch (error) {

    videosContainer.innerHTML = `
      <p class="text-red-500 text-xl">
        Failed to fetch videos
      </p>
    `;

    console.log(error);
  }
}

fetchVideos();