/* ================= COUNTER ANIMATION ================= */
const counters = document.querySelectorAll('.counter');
let countersStarted = false;

window.addEventListener('scroll', () => {
    const stats = document.getElementById('stats');
    if (!stats) return;

    const statsTop = stats.getBoundingClientRect().top;

    if (statsTop < window.innerHeight && !countersStarted) {
        counters.forEach(counter => {
            let target = +counter.dataset.target;
            let count = 0;
            let step = target / 100;

            let interval = setInterval(() => {
                count += step;
                counter.textContent = Math.floor(count);
                if (count >= target) {
                    counter.textContent = target;
                    clearInterval(interval);
                }
            }, 20);
        });
        countersStarted = true;
    }
});

/* ================= PROJECT DETAILS DATA ================= */
const projectsData = {
    1: {
        title: "Residential Tower – New Cairo",
        description: "High-rise residential tower including structural works, MEP systems, and full architectural finishing.",
        info: [
            "Location: New Cairo",
            "Client: Private Developer",
            "Status: Ongoing",
            "Scope: Construction & Finishing"
        ],
        images: [
            "images/g1.jpg",
            "images/g2.jpg",
            "images/g3.jpg"
        ]
    },
    2: {
        title: "Commercial Mall – 6th of October",
        description: "Large commercial mall project with modern architectural design and infrastructure.",
        info: [
            "Location: 6th of October",
            "Client: Investment Company",
            "Status: Ongoing",
            "Scope: Civil & MEP Works"
        ],
        images: [
            "images/g1.jpg",
            "images/g2.jpg"
        ]
    },
    3: {
        title: "Luxury Finishing – Sheikh Zayed",
        description: "High-end interior finishing for luxury residential units with premium materials.",
        info: [
            "Location: Sheikh Zayed",
            "Client: Private Owner",
            "Status: Ongoing",
            "Scope: Interior Finishing"
        ],
        images: [
            "images/g2.jpg",
            "images/g3.jpg"
        ]
    }
};

/* ================= LOAD PROJECT DETAILS ================= */
const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

if (projectId && projectsData[projectId]) {
    document.getElementById("projectTitle").textContent =
        projectsData[projectId].title;

    document.getElementById("projectDescription").textContent =
        projectsData[projectId].description;

    const infoList = document.getElementById("projectInfo");
    projectsData[projectId].info.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        infoList.appendChild(li);
    });

    const gallery = document.getElementById("projectGallery");
    projectsData[projectId].images.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        gallery.appendChild(img);
    });
}
