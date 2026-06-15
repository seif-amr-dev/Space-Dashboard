
async function todaySpaceApi(date = "") {
  try {
    const dateParam = date ? `&date=${date}` : "";
    const Response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=DOij3z7V5TVMhva0bNdOJus1nlnxrqfs7oQVFyCb${dateParam}`
    );
    const Data = await Response.json();
    console.log(Data);
    displaySpace(Data);
  } catch (error) {
    console.error("في مشكلة حصلت وأحنا بنجيب الصورة:", error);
  }
}



const inputDate = document.getElementById("apod-date-input");
const forDate = document.getElementById("for-date");

forDate.textContent = inputDate.value;

inputDate.addEventListener("change", () => {
  forDate.textContent = inputDate.value;
});



function displaySpace(data) {
  // Image
  document.querySelector("#apod-image").src = data.url;
  document.querySelector("#apod-image").alt = data.title;

  // Title & explanation
  document.querySelector("#apod-title").textContent = data.title;
  document.querySelector("#apod-explanation").textContent = data.explanation;

  // Copyright
  document.querySelector("#apod-copyright").textContent = data.copyright
    ? `© ${data.copyright}`
    : "© NASA";

  // Dates
  const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric"
  });
  document.querySelector("#apod-date").textContent = `Astronomy Picture of the Day - ${formattedDate}`;
  document.querySelector("#apod-date-detail").innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
  document.querySelector("#apod-date-info").textContent = data.date;

  // Media type
  document.querySelector("#apod-media-type").textContent =
    data.media_type === "video" ? "Video" : "Image";

  // If it's a video, show iframe instead of img
  if (data.media_type === "video") {
    const container = document.querySelector("#apod-image-container");
    document.querySelector("#apod-image").classList.add("hidden");
    const iframe = document.createElement("iframe");
    iframe.src = data.url;
    iframe.className = "w-full h-full";
    iframe.allowFullscreen = true;
    container.appendChild(iframe);
  }
}

const dateInput = document.querySelector("#apod-date-input");
const loadBtn = document.querySelector("#load-date-btn");
const todayBtn = document.querySelector("#today-apod-btn");

loadBtn.addEventListener("click", () => {
  const selectedDate = dateInput.value;
  if (selectedDate) {
    todaySpaceApi(selectedDate);
  }
});

todayBtn.addEventListener("click", () => {
  todaySpaceApi(); // no date = today
});




/*
async function launchApi() {
  try {
    const response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );

    if (response.ok) {
      const data = await response.json();

      const launches = data.results;
      console.log("we did it");
      

      let cartona = "";

      for (let i = 0; i < launches.length; i++) {
        cartona += `
          <div class="card">
            <img
              src="${launches[i].image.image_url}"
              alt="${launches[i].name}"
            >

            <h3>${launches[i].name}</h3>

            <p>${launches[i].launch_service_provider.name}</p>

            <p>${launches[i].rocket.configuration.name}</p>
          </div>
        `;
      }

      document.querySelector("#launches-grid").innerHTML = cartona;
    }
  } catch (error) {
    console.log(error);
  }
}

launchApi();




*/


const launch = document.querySelector("#launch");
const todaySelect = document.querySelector("#today");
const today = document.querySelector("#today-in-space");
const launches = document.querySelector("#launches");
const palnetSelect = document.querySelector("#for-planet");

const planet = document.querySelector("#planets");


launch.addEventListener("click", () => {
  launches.classList.add("active");
  launches.classList.remove("passive");

  today.classList.add("passive");
  planet.classList.add("passive");
  launch.classList.add("bg")
  launch.classList.remove("bg-2")
  todaySelect.classList.add("bg-2")
  palnetSelect.classList.add("bg-2")


})


palnetSelect.addEventListener("click", () => {
  planet.classList.add("active");
  planet.classList.remove("passive");

  today.classList.add("passive");
  launches.classList.add("passive");
  palnetSelect.classList.add("bg")
  palnetSelect.classList.remove("bg-2")
  launch.classList.add("bg-2")
  todaySelect.classList.add("bg-2")

})



todaySelect.addEventListener("click", (e) => {
  today.classList.add("active");
  today.classList.remove("passive");
  launches.classList.add("passive");
  planet.classList.add("passive");
  todaySelect.classList.add("bg")
  launch.classList.add("bg-2")
  todaySelect.classList.remove("bg-2")

  console.log("hello space ");



})

















// Helper: pick badge color based on status abbreviation
function getStatusClasses(abbrev) {
  const map = {
    Go: "bg-green-500/90 text-white",
    TBC: "bg-yellow-500/90 text-white",
    TBD: "bg-blue-500/90 text-white",
    Hold: "bg-red-500/90 text-white",
  };
  return map[abbrev] ?? "bg-slate-500/90 text-white";
}

// Helper: format net date string → { date, time }
function formatNet(netString) {
  const d = new Date(netString);
  const date = d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const time =
    d.getUTCHours().toString().padStart(2, "0") +
    ":" +
    d.getUTCMinutes().toString().padStart(2, "0") +
    " UTC";
  return { date, time };
}

// Helper: days until launch (rounded down)
function daysUntil(netString) {
  const diff = new Date(netString) - new Date();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

// Render the featured launch (launches[0])
function renderFeaturedLaunch(launch) {
  const { date, time } = formatNet(launch.net);
  const days = daysUntil(launch.net);
  const statusClass = getStatusClasses(launch.status.abbrev);
  const description = launch.mission?.description ?? "No mission description available.";
  const location = launch.pad?.location?.name ?? launch.pad?.name ?? "Unknown location";
  const country = launch.pad?.country?.name ?? "";
  const imageUrl = launch.image?.image_url ?? "";

  document.querySelector("#featured-launch").innerHTML = `
    <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
      <div class="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">

        <!-- Left: details -->
        <div class="flex flex-col justify-between">
          <div>

            <!-- Badges -->
            <div class="flex items-center gap-3 mb-4">
              <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                <i class="fas fa-star"></i>
                Featured Launch
              </span>
              <span class="px-4 py-1.5 ${statusClass} rounded-full text-sm font-semibold">
                ${launch.status.abbrev}
              </span>
            </div>

            <!-- Title -->
            <h3 class="text-3xl font-bold mb-3 leading-tight">${launch.name}</h3>

            <!-- Provider & Rocket -->
            <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
              <div class="flex items-center gap-2">
                <i class="fas fa-building"></i>
                <span>${launch.launch_service_provider.name}</span>
              </div>
              <div class="flex items-center gap-2">
                <i class="fas fa-rocket"></i>
                <span>${launch.rocket.configuration.full_name}</span>
              </div>
            </div>

            <!-- Countdown -->
            <div class="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
              <i class="fas fa-clock text-2xl text-blue-400"></i>
              <div>
                <p class="text-2xl font-bold text-blue-400">${days}</p>
                <p class="text-xs text-slate-400">Days Until Launch</p>
              </div>
            </div>

            <!-- Info grid -->
            <div class="grid xl:grid-cols-2 gap-4 mb-6">
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                  <i class="fas fa-calendar"></i> Launch Date
                </p>
                <p class="font-semibold">${date}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                  <i class="fas fa-clock"></i> Launch Time
                </p>
                <p class="font-semibold">${time}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                  <i class="fas fa-map-marker-alt"></i> Location
                </p>
                <p class="font-semibold text-sm">${location}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                  <i class="fas fa-globe"></i> Country
                </p>
                <p class="font-semibold">${country}</p>
              </div>
            </div>

            <!-- Description -->
            <p class="text-slate-300 leading-relaxed mb-6">${description}</p>

          </div>

          <!-- Action buttons -->
          <div class="flex flex-col md:flex-row gap-3">
            <button class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i>
              View Full Details
            </button>
            <div class="icons self-end md:self-center">
              <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                <i class="far fa-heart"></i>
              </button>
              <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                <i class="fas fa-bell"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Right: image -->
        <div class="relative">
          <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
            ${imageUrl
      ? `<img src="${imageUrl}" alt="${launch.name}" class="w-full h-full object-cover absolute inset-0" />`
      : `<div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">
                     <i class="fas fa-rocket text-9xl text-slate-700/50"></i>
                   </div>`
    }
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>
        </div>

      </div>
    </div>
  `;
}

// Render the launches grid (launches[1] onward)
function renderLaunchesGrid(launches) {
  const grid = document.querySelector("#launches-grid");

  grid.innerHTML = launches.map((launch) => {
    const { date, time } = formatNet(launch.net);
    const statusClass = getStatusClasses(launch.status.abbrev);
    const padName = launch.pad?.name ?? "Unknown pad";
    const imageUrl = launch.image?.image_url ?? "";

    return `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">

        <!-- Card image -->
        <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden">
          ${imageUrl
        ? `<img src="${imageUrl}" alt="${launch.name}" class="w-full h-full object-cover" />`
        : `<i class="fas fa-rocket text-5xl text-slate-700"></i>`
      }
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 ${statusClass} backdrop-blur-sm rounded-full text-xs font-semibold">
              ${launch.status.abbrev}
            </span>
          </div>
        </div>

        <!-- Card body -->
        <div class="p-5">
          <div class="mb-3">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
              ${launch.name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${launch.launch_service_provider.name}
            </p>
          </div>

          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>
              <span class="text-slate-300">${date}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i>
              <span class="text-slate-300">${time}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>
              <span class="text-slate-300">${launch.rocket.configuration.name}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
              <span class="text-slate-300 line-clamp-1">${padName}</span>
            </div>
          </div>

          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
              Details
            </button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>

      </div>
    `;
  }).join("");
}

// Main fetch function
async function launchApi() {
  try {
    const response = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
    );

    if (response.ok) {
      const data = await response.json();
      const launches = data.results;

      renderFeaturedLaunch(launches[0]);
      renderLaunchesGrid(launches.slice(1));
    }
  } catch (error) {
    console.log(error);
  }
}

launchApi();




async function planetApi(planet) {
  try {
    const response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets"
    );

    const data = await response.json();

    return data.bodies.find(
      p => p.id.toLowerCase() === planet.toLowerCase()
    );

  } catch (err) {
    console.log(err);
  }
}


function showPlanet(data) {

      document.getElementById("planet-detail-image").src=data.image;
     document.getElementById("planet-detail-name").textContent=data.name;


      document.getElementById("planet-distance").textContent=data.semimajorAxis;


       document.getElementById("planet-radius").textContent=data.meanRadius;


        document.getElementById("planet-mass").textContent=data.mass.massValue;

         document.getElementById("planet-density").textContent=data.density;

          document.getElementById("planet-orbital-period").textContent=data.sideralOrbit+" "+"days"

          document.getElementById("planet-rotation").textContent=data.sideralRotation +" "+"hours";

           document.getElementById("planet-moons").textContent=data.moons ? data.moons.length : 0;
           document.getElementById("planet-gravity").textContent=data.gravity+" "+"m/s²"
          document.getElementById("planet-discovery-date").textContent=data.discoveryDate? data.discoveryDate:"ancient" ;

           document.getElementById("planet-discoverer").textContent=data.discoveredBy?data.discoveredBy:"unknown" ;
              document.getElementById("planet-body-type").textContent=data.bodyType;
                     
           document.getElementById("planet-volume").textContent=data.vol.volValue;


            document.getElementById("planet-perihelion").textContent=`${(data.perihelion / 1000000).toFixed(1)} M km`;
             document.getElementById("planet-aphelion").textContent=`${(data.aphelion / 1000000).toFixed(1)} M km`;
           
              document.getElementById("planet-eccentricity").textContent=data. eccentricity;
               document.getElementById("planet-inclination").textContent=data.inclination+"°";
                document.getElementById("planet-temp").textContent=data.avgTemp+"°C"
                 document.getElementById("planet-escape").textContent=`${(data.escape/1000).toFixed(1)} Km/s`;
              escape
         
         
          

     document.getElementById("planet-detail-description").textContent=data.description;

}
const planetContainer = document.querySelector("#planets-grid");

planetContainer.addEventListener("click", async (e) => {
  console.log("hello");
  
    const planet = e.target.closest(".planet-card");

    if (!planet) return;

    const name = planet.dataset.planetId;

    const data = await planetApi(name);

    showPlanet(data);
});
