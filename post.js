document.addEventListener("DOMContentLoaded", () => {
    let form = document.querySelector(".job-form");
    form.onsubmit = e => {
    e.preventDefault();
    let job = {
        title: form.title.value,
        description: form.description.value,
        skills: form.skills.value,
        budget: form.budget.value,
        deadline: form.deadline.value
    };
    console.log("Job Posted:", job);
    alert("Job Posted Successfully!");
    form.reset();
  };
});