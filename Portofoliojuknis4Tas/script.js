const translations={
en:{
navHome:"Home",navAbout:"About",navSkills:"Skills",navProjects:"Projects",navJourney:"Experience",navContact:"Contact",
heroEyebrow:"DIGITAL PORTFOLIO • 2026/2027",heroRole:"Aspiring IT Support Specialist <span>•</span> Computer, Printer &amp; Networking",heroIntro:"I am interested in technology and enjoy helping solve technical issues. I bring attention to detail, discipline, and a willingness to keep learning.",seeProjects:"Explore Projects",downloadCV:"Download CV",target:"Career goal: IT Support",focus:"Learning by doing",
aboutLabel:"PROFILE",aboutTitle:"About Me",aboutLead:"Technology becomes meaningful when I can use it to help others.",aboutText:"I am Natasha Nur Aulia, a Grade XII TKJ 4 student at SMK Negeri 2 Kudus with an interest in computers and technology. I have experience in digital file management, operating a paper punching machine for calendar punching, and installing Windows. My internship in the printing industry introduced me to a professional work environment and workplace responsibilities. After graduation, I aim to grow as an IT Support Specialist handling computer, printer, and network issues.",
value1:"Detail-oriented",value1d:"Paying attention to details and maintaining neatness.",value2:"Disciplined",value2d:"Following procedures and taking responsibility.",value3:"Adaptable",value3d:"Willing to learn and adjust to new tasks.",educationLabel:"CURRENT EDUCATION",major:"Computer and Network Engineering (TKJ) • 2024—2027",
skillsLabel:"COMPETENCIES",skillsTitle:"Skills & Tools",skillsIntro:"Competencies I have developed through learning and hands-on experience.",hardSkills:"Hard Skills",intermediate:"Intermediate",intermediate2:"Intermediate",intermediate3:"Intermediate",beginner:"Beginner",practice:"Practical experience",networkSkill:"Network devices (router, switch, AP)",printerSkill:"Printer maintenance",finishingSkill:"Finishing machine operation",softSkills:"Soft Skills",teamwork:"Teamwork · Intermediate",communication:"Client communication · Intermediate",time:"Time management · Intermediate",selfLearning:"Self-directed learning · Intermediate",detail:"Attention to detail & neatness · Intermediate",toolsTitle:"Tools I Use",
workLabel:"SELECTED WORK",projectsTitle:"Featured Projects",projectsIntro:"Three practical experiences that have shaped my technical skills and attention to detail.",evidence1:"VISUAL EVIDENCE • FOLDER STRUCTURE",projectType1:"FILE MANAGEMENT",p1problem:"Customer files came in different formats and sizes, so they needed to be organized and prepared for production.",myTasks:"My Tasks",result:"RESULT",p1result:"Files were stored neatly, organized, and ready for the printing process.",internship:"During internship",p1duration:"Duration: Internship • 11 May–11 September 2026",p1role:"Role: Customer file handler",p1tools:"Tools: Computer/laptop, digital storage",evidence2:"VISUAL EVIDENCE • PAPER PUNCHING PROCESS",projectType2:"PRODUCTION OPERATIONS",p2title:"Calendar Punching Using a Paper Punching Machine",p2problem:"Stacks of calendars needed to be punched precisely so they could be fitted with spiral wire or hanging hooks.",myTasks2:"My Role & Tasks",result2:"RESULT",p2result:"Calendar holes were aligned and neat, ready for the finishing process.",paperPunch:"Paper punching machine",oneDay:"Duration: 1 day • September 2026",p2role:"Role: Paper punching machine operator",p2tools:"Tools: Punching machine, paper/calendar",evidence3:"VISUAL EVIDENCE • WINDOWS SETUP",projectType3:"OPERATING SYSTEM",p3title:"Windows Installation",p3problem:"A computer needs an operating system to be ready for everyday tasks.",myTasks3:"My Role & Tasks",p3result:"Windows was installed and ran normally with drivers installed.",classPractice:"Duration: Grade X practical class",p3role:"Role: Windows installation operator",p3tools:"Tools: Computer/virtual machine, Windows installer (USB/ISO)",proofNote:"Note: Visual documentation is taken from the previously prepared practical portfolio. Project details are based on the experiences recorded in that portfolio.",
journeyLabel:"JOURNEY",journeyTitle:"Experience & Achievements",journeyIntro:"Experiences that helped build my work habits, responsibility, and communication skills.",internRole:"Internship • Printing Industry",internDesc:"Managed customers’ digital files, checked formats and sizes, prepared files before production, and operated a paper punching machine for calendars.",organization:"ORGANIZATION",scoutRole:"Scout • Bantara and Laksana levels",scoutDesc:"Achieved Scout Bantara and Laksana levels and received Scout certificates. These experiences developed discipline, teamwork, and responsibility.",achievement:"ACHIEVEMENT",mcTitle:"Master of Ceremonies (MC)",mcDesc:"Received a trophy as an event host; this experience strengthened my confidence and public speaking skills.",education:"EDUCATION",subjects:"Key vocational subjects: Network System Administration, Basic Networking, Computer Hardware, Network Configuration and Troubleshooting.",
contactTitle:"Let’s connect.",contactText:"I am open to IT Support opportunities. Feel free to contact me to discuss ideas or share experiences.",professionalEmail:"PROFESSIONAL EMAIL",location:"LOCATION",professionalProfiles:"LINKEDIN / GITHUB",profilePending:"Not provided yet",portfolioDownloadsLabel:"DOWNLOAD PORTFOLIO PDF",portfolioID:"Indonesian Portfolio",portfolioEN:"English Portfolio",
contactTitle:"Let’s connect.",contactText:"I am open to IT Support opportunities. Send me a message using the form below.",
formNameLabel:"Name",formNamePlaceholder:"Your full name",formEmailLabel:"Email address",formMessageLabel:"Message",
formMessagePlaceholder:"Write your message...",sendMessage:"Send Message",formNote:"Messages are sent to Natasha’s email through FormSubmit. First-time use requires email activation.",
downloadDocs:"DOCUMENTS",footer:"Built with a commitment to continuous learning.",
graphicSkill:"Graphic design (Canva, CapCut)",printSkill:"Printing machine operation",windowsSkill:"Windows installation",result3:"RESULT",
heroScroll:"GULIR UNTUK MENJELAJAHI",studentNo:"No. Absen 28",contactEyebrow:"05 / KONTAK",
floatingTitle:"Komputer & Jaringan",documentApps:"Aplikasi Dokumen",
digitalFileTitle:"Manajemen File Digital",computerLaptop:"Komputer / Laptop",digitalStorage:"Penyimpanan Digital",
digitalFileSub:"Manajemen file digital",instagramLabel:"INSTAGRAM",internshipDate:"11 MEI — 11 SEPTEMBER 2026"
}};
const listTranslations={
en:{
p1tasks:["Received and checked customer files.","Grouped files by order type.","Stored and prepared files before production."],
p2tasks:["Adjusted the paper stopper.","Arranged stacks of calendar paper.","Operated the paper punching machine."],
p3tasks:["Prepared the Windows installer using a USB drive or ISO file.","Installed Windows on a computer or virtual machine.","Installed drivers to ensure devices worked."]
}};
const fixedTextTranslations = [
 [".hero-bottom span:first-child", "GULIR UNTUK MENJELAJAHI", "SCROLL TO EXPLORE"],
 [".hero-meta span:nth-of-type(2)", "No. Absen 28", "Student No. 28"],
 [".contact-heading .eyebrow", "05 / KONTAK", "05 / CONTACT"],
 [".floating-card b", "Komputer &amp; Jaringan", "Computer &amp; Network"],
 [".tools-grid span:last-child", "Aplikasi Dokumen", "Document Apps"],
 [".skill-row:first-child small", "Manajemen file digital", "Digital file management"],
 [".project-card:first-of-type .project-info h3", "Manajemen File Digital", "Digital File Management"],
 [".project-card:first-of-type .project-tags span:nth-child(1)", "Komputer / Laptop", "Computer / Laptop"],
 [".project-card:first-of-type .project-tags span:nth-child(2)", "Penyimpanan Digital", "Digital Storage"],
 [".contact-details small:nth-of-type(3)", "INSTAGRAM", "INSTAGRAM"],
 [".skills-section .section-heading h2", "Keahlian dan Alat", "Skills & Tools"],
 [".tools-title", "Alat yang Digunakan", "Tools I Use"],
 [".skill-column:first-child h3", "Keahlian Teknis", "Hard Skills"],
 [".skill-column:nth-child(2) h3:first-child", "Keterampilan Nonteknis", "Soft Skills"],
 [".floating-card small", "Belajar melalui praktik", "Learning by doing"],
 [".timeline-item:first-child .timeline-date", "11 MEI — 11 SEPTEMBER 2026", "11 MAY — 11 SEPTEMBER 2026"]
];
function setLanguage(lang){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const key=el.dataset.i18n;
  if(lang==="en" && translations.en[key]) el.innerHTML=translations.en[key];
  else if(lang==="id") el.innerHTML=el.dataset.original;
 });
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
  const key=el.dataset.i18nPlaceholder;
  if(lang==="en" && translations.en[key]) el.placeholder=translations.en[key];
  else if(lang==="id") el.placeholder=el.dataset.originalPlaceholder;
 });
 document.querySelectorAll("[data-i18n-list]").forEach(el=>{
  const key=el.dataset.i18nList;
  if(lang==="en" && listTranslations.en[key]) el.innerHTML=listTranslations.en[key].map(x=>`<li>${x}</li>`).join("");
  else if(lang==="id") el.innerHTML=el.dataset.original;
 });
 fixedTextTranslations.forEach(([selector,idText,enText])=>{
  const el=document.querySelector(selector);
  if(el) el.innerHTML=lang==="en"?enText:idText;
 });
 document.querySelectorAll(".lang-btn").forEach(b=>b.classList.toggle("active",b.dataset.lang===lang));
 localStorage.setItem("natashaPortfolioLanguage",lang);
}
document.querySelectorAll("[data-i18n],[data-i18n-list]").forEach(el=>el.dataset.original=el.innerHTML);
document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.dataset.originalPlaceholder=el.placeholder);
document.querySelectorAll(".lang-btn").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
const saved=localStorage.getItem("natashaPortfolioLanguage"); setLanguage(saved==="en"?"en":"id");
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}));
const sections=[...document.querySelectorAll("main section[id]")];
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id));}}),{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>observer.observe(s));


// Subtle scroll-reveal and technical skill-bar animation. Respects reduced-motion settings.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('motion-ready');
  const revealTargets = document.querySelectorAll('.section-heading, .about-grid, .education-strip, .skill-column, .project-card, .timeline-item, .contact-layout');
  revealTargets.forEach((el, index) => { el.classList.add('reveal-up'); el.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 90}ms`); });
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(el => revealObserver.observe(el));
}
