// Get inputs
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const sectionInput = document.getElementById("section");


window.addEventListener("load", () => {
    const profile = JSON.parse(localStorage.getItem("profileData"));

    if (profile) {
        nameInput.value = profile.name || "";
        emailInput.value = profile.email || "";
        passwordInput.value = profile.password || "";
        sectionInput.value = profile.section || "";
    }
});


function saveProfile() {
    const profileData = {
        name: nameInput.value,
        email: emailInput.value,
        password: passwordInput.value,
        section: sectionInput.value
    };

    localStorage.setItem("profileData", JSON.stringify(profileData));
}

nameInput.addEventListener("input", saveProfile);
emailInput.addEventListener("input", saveProfile);
passwordInput.addEventListener("input", saveProfile);
sectionInput.addEventListener("input", saveProfile);

document.querySelector(".profile-form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Profile updated!");
});