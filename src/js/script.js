// Modal

const modal = document.getElementById("modal");

const openModal = document.getElementById("openModal");

const closeBtn = document.querySelector(".close");

if(openModal){

    openModal.onclick = function(){

        modal.style.display = "block";

    }

}

if(closeBtn){

    closeBtn.onclick = function(){

        modal.style.display = "none";

    }

}

window.onclick = function(event){

    if(event.target == modal){

        modal.style.display = "none";

    }

}

// Form Validation

const form = document.getElementById("contactForm");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("name").value;

        const email = document.getElementById("email").value;

        const message = document.getElementById("message").value;

        if(name === "" || email === "" || message === ""){

            alert("Please fill all fields");

        }
        else{

            alert("Message sent successfully!");

            form.reset();

        }

    });

}