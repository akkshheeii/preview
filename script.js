
document.addEventListener("DOMContentLoaded", (event) => {
  const a = document.getElementById('skilled')
    gsap.registerPlugin(MotionPathPlugin,ScrollTrigger,ScrollSmoother,ScrollToPlugin)
  // create the scrollSmoother before your scrollTriggers

  gsap.to(".skillicon", {
  rotation: 360,
  scrollTrigger: {
    start: "top top",
    end: "bottom top",
    scrub: true,
    pin: true 
  }
});
  

 });


const projectData = {

p1:{
    no:"01 — FEATURED PROJECT",

    title:"Cloud Storage System",

    desc:`A full-stack cloud storage platform designed to provide a secure and intuitive file management experience. Users can upload, organize, search, download, and manage files through a responsive web interface. The application integrates authentication, storage analytics, folder organization and server-side file handling using Flask and SQLite.`,

    video:"DemoVideos/CloudSystem.mp4",

    github:"https://github.com/akkshheeii/CloudStorage",

    skills:[
        "Python",
        "Flask",
        "SQL",
        "HTML",
        "CSS",
        "JS"
    ],

    features:[
        "User Authentication",
        "Secure File Upload",
        "Drag & Drop",
        "Storage Analytics"
    ]
},


p2:{

    no:"02 — FEATURED PROJECT",

    title:"Clipboard Manager",

    desc:`A productivity-focused clipboard management application designed to store, organize, and retrieve copied content efficiently. The system improves workflow by providing quick access to previously copied data.`,

    video:"DemoVideos/ClipBoard.mp4",

    github:"https://github.com/akkshheeii/ClipBoard",

    skills:[
        "Python",
        "Flask",
        "SQLite",
        "HTML",
        "CSS"
    ],

    features:[
        "Clipboard History",
        "Favorites",
        "Content Storage",
        "Quick Access"
    ]
},

p3:{

    no:"03 — FEATURED PROJECT",

    title:"Emergency Audio Capture",

    desc:`An intelligent audio monitoring utility that continuously buffers microphone input and preserves recordings after detecting loud sound events. The application captures audio before and after the trigger, making it suitable for emergency recording, monitoring, and event documentation.`,

    video:"DemoVideos/EmergencyAudioRolling.mp4",

    github:"https://github.com/akkshheeii/Emergency-Audio-Rolling-Capture",

    skills:[
        "Python",
        "PyAudio",
        "Threading"
    ],

    features:[
        "Rolling Buffer",
        "Sound Detection",
        "Auto Recording",
        "Event Capture",
        "Background Monitoring",
        "Audio Export"
    ]
},
p4:{

    no:"04 — FEATURED PROJECT",

    title:"File Security Analyzer",

    desc:` An offline security analysis tool that inspects uploaded files through metadata evaluation, hash generation, and heuristic detection methods. Generates detailed security reports to help users identify suspicious characteristics while keeping all analysis completely local without cloud services.`,

    video:"DemoVideos/FileSecurityAnalyzer.mp4",

    github:"https://github.com/akkshheeii/FileSecurity-Analyser",

    skills:[
        "Python",
        "Flask",
        "ClamAV",
        "HTML",
        "CSS"
    ],

    features:[
        "Hash Generation",
        "Metadata Analysis",
        "Heuristic Checks",
        "ClamAV Scanning",
        "Local Processing",
        "Security Reports"
    ]
},
p5:{

    no:"05 — FEATURED PROJECT",

    title:"File Organizer",

    desc:`A desktop automation utility that categorizes files into organized folders based on extensions and predefined sorting rules. Designed to simplify file management by automatically reducing desktop clutter while providing an intuitive interface for quick organization tasks.`,

    video:"DemoVideos/FileOrganizer.mp4",

    github:"https://github.com/akkshheeii/File-Organizer",

    skills:[
        "Python",
        "OS"
    ],

    features:[
        "Auto Sorting",
        "File Categories",
        "Extension Detection",
        "Folder Creation",
        "Desktop Cleanup",
        "Rule-Based Actions"
    ]
},
p6:{

    no:"06 — FEATURED PROJECT",

    title:"Voice Commands",

    desc:`A voice-controlled desktop assistant capable of recognizing spoken commands and executing predefined system operations automatically. Supports hands-free interaction by launching applications, opening websites, and performing simple productivity tasks using speech recognition.`,

    video:"DemoVideos/VoiceRecognition.mp4",

    github:"https://github.com/akkshheeii/Voice-Recognition-Commands  ",

    skills:[
        "Python",
        "SpeechRecognition",
        "PyAudio"
    ],

    features:[
        "Voice Commands",
        "Speech Recognition",
        " Website Launching",
        "Desktop Control",
        "Hands-Free Usage",
        "Command Mapping"
    ]
}

};

function goToRepo(p){

    let repo = projectData[p].github;
    console.log(repo)

    window.open(repo, "_blank");

}

function openPopup(p){

    let project = projectData[p];
    document.body.style.overflow = "hidden";
    document.getElementById("projecto").style.display="flex";
    document.getElementById("pno").innerHTML = project.no;
    document.getElementById("ptitle").innerHTML = project.title;
    document.getElementById("pdesc").innerHTML = project.desc;
    document.getElementById("videoSource").src = project.video;
    document.getElementById("demoVideo").load();
    document.getElementById("githubLink").href = project.github;
    let skillBox = document.getElementById("skillbox");
    skillBox.innerHTML="";
    project.skills.forEach(skill=>{
        skillBox.innerHTML += 
        `<button>${skill}</button>`;
    });
    let featureBox = document.getElementById("featurebox");
    featureBox.innerHTML="";
    project.features.forEach((feature,index)=>{

        featureBox.innerHTML += 
        `<span>${feature}</span>`;

        if(index != project.features.length-1){
            featureBox.innerHTML += " · ";
        }

    });

}
function closePopup(){
    const video = document.getElementById("demoVideo");
    video.pause();
    video.currentTime = 0;

   document.body.style.overflow = "auto";
    document.getElementById("projecto").style.display="none";
}
 

document.querySelector(".close").onclick = closePopup;

