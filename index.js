// ================= DOCUMENT LINKS =================

const docs = {
    resume: "documents/resume.pdf",
    diploma: "documents/diploma.png",
    class12: "documents/class12.png",
    class10: "documents/class10.png",
    internship: "documents/internship.pdf",
    offer: "documents/offer.pdf",

    basicComputer: "documents/basic computer certificate.pdf",
    basicComputerMarksheet: "documents/basic computer marksheet.pdf",

    webDevelopment: "documents/web development diploma.pdf",
    webDevelopmentMarksheet: "documents/web development marksheet.pdf",

    cssCertificate: "documents/css certificate.pdf",
    cssMarksheet: "documents/css marksheet.pdf",

    organizationalBehaviour: "documents/organizational behaviour.pdf"
};


// ================= EDUCATION =================

const education = [
    [
        "2024–2027",
        "B.Tech in Computer Science and Engineering",
        "Jaypee Institute of Information Technology, Noida",
        "6.21 CGPA · Pursuing",
        ""
    ],

    [
        "2022–2024",
        "Diploma in Computer Science and Engineering (Lateral Entry)",
        "Prasad Polytechnic, Lucknow",
        "77.53% · First Division",
        docs.diploma
    ],

    [
        "2021–2022",
        "Intermediate – Science",
        "Navyug Inter College, Bahraich",
        "64% · First Division",
        docs.class12
    ],

    [
        "2019–2020",
        "High School",
        "Jai Maa Kali Inter College, Urra, Bahraich",
        "78% · First Division",
        docs.class10
    ]
];


// ================= PROJECTS =================

const projects = [
    {
        title: "Weather App",

        icon: "fa-solid fa-cloud-sun",

        tech: [
            "Python",
            "Tkinter",
            "OpenWeather API"
        ],

        description:
            "Desktop weather application displaying live temperature, pressure and weather conditions for selected locations.",

        live: "",
        github: ""
    },

    {
        title: "Task Management System",

        icon: "fa-solid fa-list-check",

        tech: [
            "HTML",
            "CSS",
            "PHP",
            "MySQL"
        ],

        description:
            "Employee task and leave management portal with admin approvals, prepared statements and composite indexes.",

        live: "",
        github: ""
    }
];


// ================= CERTIFICATES =================

// Custom order:
// 96, 94, 99, 98, 90, 84, 79, 78, 70

const certificates = [

    [
        "Organizational Behaviour: Individual Dynamics in Organization",
        "IIT Guwahati",
        "96%",
        "Elite + Gold · Top 5%",
        "Jan–Apr 2026",
        docs.organizationalBehaviour,
        "NPTEL",
        ""
    ],

    [
        "Generative AI for Computer Vision",
        "IIT Guwahati",
        "94%",
        "Elite + Gold",
        "Jul–Oct 2026",
        "documents/genai-vision.pdf",
        "NPTEL",
        ""
    ],

    [
        "Web Development Diploma",
        "STP Computer Education",
        "99%",
        "A Grade · 12 Months",
        "Feb 2024–Feb 2025",
        docs.webDevelopment,
        "Other",
        docs.webDevelopmentMarksheet
    ],

    [
        "CSS Course",
        "STP Computer Education",
        "98%",
        "A Grade · 1 Month",
        "Dec 2023–Jan 2024",
        docs.cssCertificate,
        "Other",
        docs.cssMarksheet
    ],

    [
        "Basic Computer Course",
        "STP Computer Education",
        "90%",
        "A Grade · 3 Months",
        "Sep–Dec 2023",
        docs.basicComputer,
        "Other",
        docs.basicComputerMarksheet
    ],

    [
        "Fundamentals of Generative AI and Large Language Models: Theory and Practice",
        "IISc Bangalore",
        "84%",
        "Elite + Silver",
        "Jul–Oct 2026",
        "documents/genai-llm.pdf",
        "NPTEL",
        ""
    ],

    [
        "HR Analytics",
        "IIT Roorkee",
        "79%",
        "Elite + Silver",
        "Jul–Oct 2026",
        "documents/hr-analytics.pdf",
        "NPTEL",
        ""
    ],

    [
        "Cloud Computing",
        "IIT Kharagpur",
        "78%",
        "Elite + Silver",
        "Jan–Apr 2026",
        "documents/cloud.pdf",
        "NPTEL",
        ""
    ],

    [
        "Deep Learning for Natural Language Processing",
        "IIT Kharagpur",
        "70%",
        "Elite",
        "Jul–Oct 2026",
        "documents/nlp.pdf",
        "NPTEL",
        ""
    ]

];


// ================= TECHNICAL SKILLS =================

const skills = {

    "Programming": [
        "C",
        "C++",
        "Java",
        "Python"
    ],

    "Web development": [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Bootstrap"
    ],

    "Core CS": [
        "DSA",
        "DBMS"
    ],

    "Tools & platforms": [
        "VS Code",
        "LeetCode",
        "CodeChef",
        "GeeksforGeeks"
    ]

};


const skillIcons = {

    "Programming": "fa-solid fa-code",

    "Web development": "fa-solid fa-globe",

    "Core CS": "fa-solid fa-microchip",

    "Tools & platforms": "fa-solid fa-screwdriver-wrench"

};


// ================= CODING & SOCIAL PROFILES =================

const profiles = [

    {
        name: "LeetCode",

        icon: "fa-solid fa-code",

        color: "#ffa116",

        url: "https://leetcode.com/u/akashmaurya2004/",

        description:
            "Data Structures, Algorithms and Competitive Programming.",

        solved: 204
    },

    {
        name: "GeeksforGeeks",

        icon: "fa-solid fa-laptop-code",

        color: "#2fbb70",

        url: "https://www.geeksforgeeks.org/profile/akash_maurya",

        description:
            "Data Structures, Algorithms and Problem Solving.",

        solved: 348
    },

    {
        name: "CodeChef",

        icon: "fa-solid fa-code",

        color: "#d6a675",

        url: "https://www.codechef.com/users/akash_maurya56",

        description:
            "Competitive Programming and Algorithmic Problem Solving.",

        solved: 326
    },

    {
        name: "LinkedIn",

        icon: "fa-brands fa-linkedin",

        color: "#0a9be0",

        url: "https://www.linkedin.com/in/akash-maurya-174ab0324/",

        description:
            "Professional networking, career journey and achievements."
    },

    {
        name: "X (Twitter)",

        icon: "fa-brands fa-x-twitter",

        color: "#f1f3ff",

        url: "https://x.com/Akashma74696139",

        description:
            "Technology, programming and personal insights."
    },

    {
        name: "Instagram",

        icon: "fa-brands fa-instagram",

        color: "#e1306c",

        url: "https://www.instagram.com/axash_maurya/",

        description:
            "Personal interests and creative moments."
    }

];


// ================= HELPER FUNCTIONS =================

const $ = id => document.getElementById(id);


const esc = s => String(s).replace(

    /[&<>"']/g,

    c => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    }[c])

);


function link(url, label) {

    return url

        ? `<a class="btn secondary"
              href="${esc(url)}"
              target="_blank"
              rel="noopener noreferrer">

              ${esc(label)} ↗

           </a>`

        : `<span class="disabled">

              ${esc(label)} — not added

           </span>`;

}


// ================= REDUCED MOTION =================

const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


function reducedMotion() {

    return motionPreference.matches;

}


// ================= RENDER SKILLS =================

function renderSkills() {

    $("skill-grid").innerHTML = Object.entries(skills)

        .map(([title, items]) => `

            <article>

                <div class="skill-icon">

                    <i class="${skillIcons[title]}"></i>

                </div>

                <h3>${esc(title)}</h3>

                <div class="tags">

                    ${items.map(x => `

                        <span class="tag">

                            ${esc(x)}

                        </span>

                    `).join("")}

                </div>

            </article>

        `).join("");

}

renderSkills();


// ================= RENDER EDUCATION =================

function renderEducation() {

    $("education-list").innerHTML = education

        .map(([date, title, school, score, url]) => `

            <article>

                <p class="eyebrow">${esc(date)}</p>

                <h3>${esc(title)}</h3>

                <p>${esc(school)}</p>

                <strong>${esc(score)}</strong>

                ${url ? `

                    <div class="actions">

                        ${link(url, "View marksheet")}

                    </div>

                ` : ""}

            </article>

        `).join("");

}

renderEducation();


// ================= INTERNSHIP LINKS =================

$("experience-links").innerHTML =

    link(docs.internship, "Internship certificate")

    +

    link(docs.offer, "Offer letter");


// ================= RENDER PROJECTS =================

function renderProjects() {

    $("project-grid").innerHTML = projects

        .map(p => `

            <article>

                <div class="project-art">

                    <i class="${esc(p.icon)}"></i>

                </div>

                <h3>${esc(p.title)}</h3>

                <p>${esc(p.description)}</p>

                <div class="tags">

                    ${p.tech.map(t => `

                        <span class="tag">

                            ${esc(t)}

                        </span>

                    `).join("")}

                </div>

                <div class="actions">

                    ${link(p.live, "Live demo")}

                    ${link(p.github, "Source code")}

                </div>

            </article>

        `).join("");

}

renderProjects();


// ================= CERTIFICATE SCORE COLOR =================

function getScoreClass(score, award) {

    const percentage = parseFloat(score);

    // NPTEL Gold

    if (award.includes("Gold")) {

        return "gold";

    }

    // NPTEL Silver

    if (award.includes("Silver")) {

        return "silver";

    }

    // STP certificates with 90% or above

    if (percentage >= 90) {

        return "gold";

    }

    // Scores between 80% and 89%

    if (percentage >= 80) {

        return "silver";

    }

    // Default color

    return "";

}


// ================= RENDER CERTIFICATES =================

function renderCerts(filter = "all") {

    $("cert-grid").innerHTML = certificates

        .filter(c => filter === "all" || c[6] === filter)

        .map(([

            title,
            org,
            score,
            award,
            date,
            url,
            category,
            marksheet

        ]) => {

            const scoreClass = getScoreClass(score, award);

            return `

                <article class="certificate-card">

                    <p class="eyebrow">

                        ${esc(org)}

                    </p>

                    <h3>${esc(title)}</h3>

                    ${score ? `

                        <div class="score ${scoreClass}">

                            ${esc(score)}

                        </div>

                    ` : ""}

                    <span class="tag award-tag ${scoreClass}">

                        ${award.includes("Gold")

                            ? '<i class="fa-solid fa-medal"></i>'

                            : award.includes("Silver")

                                ? '<i class="fa-solid fa-award"></i>'

                                : ''

                        }

                        ${esc(award)}

                    </span>

                    <p>${esc(date)}</p>

                    <div class="actions">

                        ${link(url, "View certificate")}

                        ${marksheet

                            ? link(marksheet, "View marksheet")

                            : ""

                        }

                    </div>

                </article>

            `;

        }).join("");

}

renderCerts();


// ================= RENDER CODING PROFILES =================

function renderProfiles() {

    const profileGrid = document.querySelector(
        "#profiles .profile-grid"
    );

    if (!profileGrid) return;

    profileGrid.innerHTML = profiles.map(p => `

        <article class="platform-card"
            style="--platform-color:${p.color}">

            <div class="platform-icon">

                <i class="${esc(p.icon)}"></i>

            </div>

            <h3>${esc(p.name)}</h3>

            <p>${esc(p.description)}</p>

            ${typeof p.solved === "number" ? `

                <div class="solved-count">

                    <strong>${p.solved}</strong>

                    <span>Problems Solved</span>

                </div>

            ` : ""}

            <div class="actions">

                <a href="${esc(p.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn secondary platform-btn">

                    View Profile

                    <i class="fa-solid fa-arrow-up-right-from-square"></i>

                </a>

            </div>

        </article>

    `).join("");

}

renderProfiles();


// ================= UPDATE PROFILE HEADING =================

const profileHeading = document.querySelector(
    "#profiles .section-heading h2"
);

if (profileHeading) {

    profileHeading.innerHTML =

        `Coding &amp; Social <span>Profiles.</span>`;

}


const profileDescription = document.querySelector(
    "#profiles .section-heading > p:last-child"
);

if (profileDescription) {

    profileDescription.textContent =

        "Explore my coding achievements and professional profiles.";

}


// ================= TOTAL CODING PROBLEMS =================

const totalSolved = profiles.reduce(

    (total, profile) => total + (profile.solved || 0),

    0

);


const profileGrid = document.querySelector(
    "#profiles .profile-grid"
);


if (profileGrid) {

    profileGrid.insertAdjacentHTML("beforebegin", `

        <div class="coding-summary">

            <div class="coding-summary-icon">

                <i class="fa-solid fa-laptop-code"></i>

            </div>

            <div>

                <h3>${totalSolved}</h3>

                <p>Total Problems Solved Across Platforms</p>

                <small>

                    LeetCode · GeeksforGeeks · CodeChef

                </small>

            </div>

        </div>

    `);

}


// ================= UPDATE ABOUT STATISTICS =================

const nptelCertificates = certificates.filter(

    c => c[6] === "NPTEL"

);


const highestNptelScore = Math.max(

    ...nptelCertificates.map(c => parseFloat(c[2]))

);


const aboutStats = document.querySelectorAll(

    "#about .stats-grid .stat"

);


if (aboutStats.length >= 4) {

    aboutStats[1].querySelector("h3").textContent =

        nptelCertificates.length;


    aboutStats[2].querySelector("h3").textContent =

        highestNptelScore + "%";

}


// ================= UPDATE SOCIAL LINKS =================

// Replace old LeetCode profile everywhere

document.querySelectorAll('a[href*="leetcode.com/u/"]')

    .forEach(a => {

        a.href = profiles[0].url;

    });


// Add social icons to hero and footer

document.querySelectorAll(".social-links").forEach(container => {

    profiles.forEach(profile => {

        const exists = [...container.querySelectorAll("a")]

            .some(a =>

                a.href.replace(/\/$/, "") ===

                profile.url.replace(/\/$/, "")

            );


        if (!exists) {

            container.insertAdjacentHTML("beforeend", `

                <a href="${esc(profile.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="${esc(profile.name)}"
                    title="${esc(profile.name)}"
                    style="--social-color:${profile.color}">

                    <i class="${esc(profile.icon)}"></i>

                </a>

            `);

        }

    });

});


// ================= CERTIFICATE FILTER =================

let currentFilter = "all";


$("filters").addEventListener("click", e => {

    const button = e.target.closest("[data-filter]");

    if (!button) return;

    const filter = button.dataset.filter;

    if (filter === currentFilter) return;

    currentFilter = filter;


    document.querySelectorAll(".chip").forEach(b => {

        b.classList.toggle("active", b === button);

        b.setAttribute("aria-pressed", b === button);

    });


    const grid = $("cert-grid");


    if (revealObserver) {

        grid.querySelectorAll(".reveal").forEach(card => {

            revealObserver.unobserve(card);

        });

    }


    renderCerts(filter);


    if (!reducedMotion() && grid.animate) {

        grid.animate(

            [
                {
                    opacity: 0.4,

                    transform: "translateY(8px)"
                },

                {
                    opacity: 1,

                    transform: "translateY(0)"
                }
            ],

            {
                duration: 300,

                easing: "ease-out"
            }

        );

    }


    scheduleLayoutUpdate();

});


// ================= MOBILE NAVIGATION =================

const nav = $("nav");

const menu = $("menu");


function closeMenu() {

    nav.classList.remove("open");

    menu.setAttribute("aria-expanded", "false");

    menu.innerHTML = `

        <i class="fa-solid fa-bars"></i>

    `;

}


menu.addEventListener("click", () => {

    const opened = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", opened);

    menu.innerHTML = opened

        ? `<i class="fa-solid fa-xmark"></i>`

        : `<i class="fa-solid fa-bars"></i>`;

});


document.addEventListener("click", e => {

    if (

        !nav.contains(e.target) &&

        !menu.contains(e.target)

    ) {

        closeMenu();

    }

});


document.addEventListener("keydown", e => {

    if (e.key === "Escape") {

        closeMenu();

    }

});


// ================= SMOOTH SCROLLING =================

document.querySelectorAll('a[href^="#"]').forEach(a => {

    a.addEventListener("click", e => {

        const id = a.getAttribute("href").slice(1);

        const target = $(id);

        if (!target) return;


        e.preventDefault();

        closeMenu();


        if (id === "home") {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion()

                    ? "instant"

                    : "smooth"

            });

        } else {

            target.scrollIntoView({

                behavior: reducedMotion()

                    ? "instant"

                    : "smooth",

                block: "start"

            });

        }


        if (location.hash !== "#" + id) {

            history.pushState(null, "", "#" + id);

        }

    });

});


// ================= SCROLL REVEAL =================

let revealObserver = null;


if (

    !reducedMotion() &&

    "IntersectionObserver" in window

) {

    revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.08

    });


    document.querySelectorAll(

        "section:not(.hero) article, .section-heading, .coding-summary"

    ).forEach(el => {

        el.classList.add("reveal");

        revealObserver.observe(el);

    });

}


// ================= TYPING ANIMATION =================

const words = [

    "Software Developer",

    "CSE Student",

    "Problem Solver",

    "AI Enthusiast"

];


const typingElement = $("typing");


let wordIndex = 0;

let charIndex = words[0].length;

let deleting = true;

let typingTimer;


function type() {

    if (reducedMotion()) {

        typingElement.textContent = words[0];

        return;

    }


    const word = words[wordIndex];


    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }


    typingElement.textContent =

        word.substring(0, charIndex);


    let delay = deleting ? 35 : 75;


    if (!deleting && charIndex === word.length) {

        deleting = true;

        delay = 1800;

    } else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        delay = 300;

    }


    typingTimer = setTimeout(type, delay);

}


function startTyping() {

    clearTimeout(typingTimer);

    wordIndex = 0;

    charIndex = words[0].length;

    deleting = true;

    typingElement.textContent = words[0];


    if (!reducedMotion() && !document.hidden) {

        typingTimer = setTimeout(type, 1800);

    }

}

startTyping();


// ================= PAUSE TYPING =================

document.addEventListener("visibilitychange", () => {

    clearTimeout(typingTimer);


    if (!document.hidden && !reducedMotion()) {

        typingTimer = setTimeout(type, 500);

    }

});


motionPreference.addEventListener("change", () => {

    startTyping();


    if (reducedMotion() && revealObserver) {

        revealObserver.disconnect();

        document.querySelectorAll(".reveal").forEach(el => {

            el.classList.add("visible");

        });

    }

});


// ================= OPTIMIZED SCROLL =================

const progress = $("progress");

const topButton = $("top");


const sections = [

    ...document.querySelectorAll("section[id]")

];


const navLinks = [

    ...document.querySelectorAll("nav a")

];


let sectionPositions = [];

let maxScroll = 0;

let scrollFrame = 0;

let layoutFrame = 0;

let activeSection = "";

let topVisible = false;


// ================= UPDATE LAYOUT =================

function updateLayout() {

    sectionPositions = sections.map(section => ({

        id: section.id,

        top: section.getBoundingClientRect().top + window.scrollY

    }));


    maxScroll = Math.max(

        0,

        document.documentElement.scrollHeight - window.innerHeight

    );

}


// ================= UPDATE SCROLL =================

function updateScroll() {

    const y = window.scrollY;


    const percentage = maxScroll > 0

        ? Math.min(1, Math.max(0, y / maxScroll))

        : 0;


    progress.style.transform = `scaleX(${percentage})`;


    // Back to top button

    const showTop = y > 500;


    if (showTop !== topVisible) {

        topVisible = showTop;

        topButton.classList.toggle("show", showTop);

    }


    // Active navigation

    let current = "home";


    for (const section of sectionPositions) {

        if (y + 150 >= section.top) {

            current = section.id;

        } else {

            break;

        }

    }


    // Highlight contact at bottom of page

    if (maxScroll > 0 && y >= maxScroll - 5) {

        current = sections[sections.length - 1].id;

    }


    // Update active navigation

    if (current !== activeSection) {

        activeSection = current;


        navLinks.forEach(a => {

            const active = a.hash === "#" + current;

            a.classList.toggle("active", active);


            if (active) {

                a.setAttribute("aria-current", "location");

            } else {

                a.removeAttribute("aria-current");

            }

        });

    }


    scrollFrame = 0;

}


// ================= SCHEDULE SCROLL =================

function scheduleScroll() {

    if (!scrollFrame) {

        scrollFrame = requestAnimationFrame(updateScroll);

    }

}


// ================= SCHEDULE LAYOUT =================

function scheduleLayoutUpdate() {

    if (!layoutFrame) {

        layoutFrame = requestAnimationFrame(() => {

            updateLayout();

            scheduleScroll();

            layoutFrame = 0;

        });

    }

}


// ================= WINDOW EVENTS =================

window.addEventListener("scroll", scheduleScroll, {

    passive: true

});


window.addEventListener("resize", scheduleLayoutUpdate, {

    passive: true

});


window.addEventListener("load", scheduleLayoutUpdate);


// Update positions after fonts finish loading

if (document.fonts) {

    document.fonts.ready.then(scheduleLayoutUpdate);

}


// Detect layout changes

if ("ResizeObserver" in window) {

    const resizeObserver = new ResizeObserver(() => {

        scheduleLayoutUpdate();

    });


    resizeObserver.observe(document.querySelector("main"));

    resizeObserver.observe(document.querySelector("footer"));

}


// Initial calculation

updateLayout();

scheduleScroll();


// ================= BACK TO TOP =================

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: reducedMotion()

            ? "instant"

            : "smooth"

    });

});


// ================= COPYRIGHT YEAR =================

$("year").textContent = new Date().getFullYear();