document.addEventListener("DOMContentLoaded", () => {
  let form = document.getElementById("loginForm");
  let skills = document.getElementById("skills-container");
  skills.onclick = e => {
    if (e.target.classList.contains("add-skill")) {
      skills.insertAdjacentHTML("beforeend",
        '<div class="skill-group"><input type="text" name="skills[]" placeholder="Enter a skill"> <button type="button" class="remove-skill">-</button></div>'
      );
    }
    if (e.target.classList.contains("remove-skill")) {
      e.target.parentElement.remove();
    }
  };
  form.onsubmit = e => {
    e.preventDefault();
    alert("Profile Created!");
  };
});
