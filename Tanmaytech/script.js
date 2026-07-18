// ================================
// TanmayTech JavaScript
// Version 1.0
// ================================

// ---------- Search ----------
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// ---------- Category Filter ----------
const categoryButtons = document.querySelectorAll(".category");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const selected = button.dataset.category;

        cards.forEach(card => {

            if (selected === "all") {

                card.style.display = "block";

            }

            else if (card.dataset.category === selected) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

});

// ---------- Fade-in Animation ----------
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".card").forEach(card=>{

    card.classList.add("hidden");

    observer.observe(card);

});

// ---------- Scroll To Top Button ----------
const topButton = document.createElement("button");

topButton.innerHTML = "⬆";

topButton.id = "topButton";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }

});

topButton.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ---------- Copy Command Function ----------
function copyCommand(id){

    const command=document.getElementById(id);

    navigator.clipboard.writeText(command.innerText);

    const button=command.nextElementSibling;

    const oldText=button.innerText;

    button.innerText="✅ Copied!";

    setTimeout(()=>{

        button.innerText=oldText;

    },2000);

}

// ---------- Reading Progress Bar ----------
const progress=document.createElement("div");

progress.id="progressBar";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

    const totalHeight=document.documentElement.scrollHeight-window.innerHeight;

    const progressHeight=(window.scrollY/totalHeight)*100;

    progress.style.width=progressHeight+"%";

});

// ---------- Console Message ----------
console.log("%cWelcome to TanmayTech!","color:#3b82f6;font-size:18px;font-weight:bold;");
console.log("Website developed by Tanmay 🚀");