
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
    } else {
        navLinks.style.display = "flex";
    }
}


document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();


    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;


    if (name && email && message) {
        document.getElementById("formMessage").textContent = "Message envoyé avec succès ✅";
        this.reset();
    } else {
        document.getElementById("formMessage").textContent = "Veuillez remplir tous les champs ❌";
        document.getElementById("formMessage").style.color = "red";
    }
});
