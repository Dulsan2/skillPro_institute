// Get today's date
const today = new Date();
const options = { year: "numeric", month: "long", day: "numeric" };
const formattedDate = today.toLocaleDateString("en-US", options);

function login() {
  window.location.href = "/skillpro/login.html";
}

// Insert current date into calendar
document.getElementById("calendar-date").textContent = formattedDate;


// Events data
const events = [
  {
    title: "Career Fair 2025",
    tag: "Job Fair",
    registered: 145,
    capacity: 200,
    description:
      "Connect with leading employers and explore job opportunities across various industries.",
    time: "10:00 AM – 4:00 PM",
    location: "Colombo Campus",
  },
  {
    title: "Tech Workshop: AI Fundamentals",
    tag: "Workshop",
    registered: 86,
    capacity: 100,
    description:
      "Introduction to artificial intelligence and machine learning concepts for beginners.",
    time: "2:00 PM – 5:00 PM",
    location: "Online",
  },
  {
    title: "Design Thinking Bootcamp",
    tag: "Seminar",
    registered: 60,
    capacity: 80,
    description:
      "Hands-on session to learn creative problem-solving and user-centered design strategies.",
    time: "9:00 AM – 1:00 PM",
    location: "Kandy Campus",
  },
  {
    title: "Entrepreneurship 101",
    tag: "Talk",
    registered: 120,
    capacity: 150,
    description:
      "Hear from successful startup founders and learn how to launch your own business.",
    time: "11:00 AM – 2:00 PM",
    location: "Matara Campus",
  },
  {
    title: "Cybersecurity Awareness Day",
    tag: "Awareness",
    registered: 95,
    capacity: 120,
    description:
      "Learn how to protect your digital identity and stay safe online with expert tips.",
    time: "3:00 PM – 6:00 PM",
    location: "Colombo Campus",
  },
];

const container = document.getElementById("events-container");

function createEventCard(event) {
  const progress = Math.round((event.registered / event.capacity) * 100);
  const card = document.createElement("div");
  card.className = "event-card";
  card.innerHTML = `
    <span class="tag">${event.tag}</span>
    <h3>${event.title}</h3>
    <p>${event.description}</p>
    <p><strong>Date & Time:</strong> ${formattedDate}, ${event.time}</p>
    ${event.location ? `<p><strong>Location:</strong> ${event.location}</p>` : ""}
    <div class="progress-bar">
      <div class="progress-fill" style="width:${progress}%"></div>
    </div>
    <p>${event.registered}/${event.capacity} registered</p>
    <button class="register-btn">Register Now</button>
  `;
  return card;
}

events.forEach(event => container.appendChild(createEventCard(event)));

