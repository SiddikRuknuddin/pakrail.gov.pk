
// slider
const vTrack = document.getElementById('vTrack');
const sTrack = document.getElementById('sTrack');
const sThumb = document.getElementById('sThumb');

let isDragging = false;
let startX;
let startLeft;

// Set handle width based on content
function setThumbWidth() {
    const ratio = vTrack.clientWidth / vTrack.scrollWidth;
    sThumb.style.width = Math.max(40, ratio * sTrack.clientWidth) + "px";
}

// Sync thumb with scroll
vTrack.addEventListener('scroll', () => {
    if (isDragging) return;
    const scrollRatio = vTrack.scrollLeft / (vTrack.scrollWidth - vTrack.clientWidth);
    const maxLeft = sTrack.clientWidth - sThumb.clientWidth;
    sThumb.style.left = (scrollRatio * maxLeft) + "px";
});

// Drag Logic
sThumb.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX;
    startLeft = parseFloat(sThumb.style.left) || 0;
    document.body.style.cursor = 'grabbing';
});

window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    let walk = e.pageX - startX;
    let newLeft = startLeft + walk;
    const maxLeft = sTrack.clientWidth - sThumb.clientWidth;

    if (newLeft < 0) newLeft = 0;
    if (newLeft > maxLeft) newLeft = maxLeft;

    sThumb.style.left = newLeft + "px";

    const scrollRatio = newLeft / maxLeft;
    vTrack.scrollLeft = scrollRatio * (vTrack.scrollWidth - vTrack.clientWidth);
});

window.addEventListener('mouseup', () => {
    isDragging = false;
    document.body.style.cursor = 'default';
});

// Arrow Buttons Function
function move(amount) {
    vTrack.scrollBy({ left: amount, behavior: 'smooth' });
}

window.onload = setThumbWidth;
window.onresize = setThumbWidth;

// table

const updates = [
    { title: "Request for Proposal Research driven solution", desc: "To develop and implement governance structure, human resources framework and business model for the upgraded ML-1." },
    { title: "Pakistan Railways Coaches imported from China", desc: "The Chinese Embassy in Pakistan has issued a clarification of the fake news in relation to coaches imported from China." },
    { title: "Province Wise Detail of Commercial Sites On Pakistan Railways Land", desc: "" },
    { title: "RAILWAY SITES IN RAWALPINDI AND SURROUNDING AVAILABLE FOR COMMERCIAL EXPLOITATION", desc: "" },
    { title: "PUBLIC AWARENESS REGARDING USEFULNESS OF PAKISTAN CITIZEN'S PORTAL.", desc: "" },
    { title: "INVESTMENT OPPORTUNITIES 2019-20", desc: "" },
    { title: "Federal Minister Complaint Cell", desc: "Call 051-9221949, 0330-5555556 Monday to Friday 9:00 am to 5:00 pm" },
    { title: "Pakistan Railways Police", desc: "For complaints call Central Police Office on 042-99205690" },
    { title: "STAFF WELFARE ORGANISATION", desc: "" }
];

const grid = document.getElementById('updates-grid');

updates.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';

    // Title aur Description ko add karna
    card.innerHTML = `
        <a href="#">${item.title}</a>
        ${item.desc ? `<p>${item.desc}</p>` : ''}
    `;

    grid.appendChild(card);
});
// Hamburger Menu Toggle Logic
const menuToggle = document.getElementById('mobile-menu');
const navbar = document.querySelector('.custom-navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
    
    // Icon change logic (Bars to X)
    const icon = menuToggle.querySelector('i');
    if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});