

function toggleTourFacts()
{
    const button = document.getElementById("learnMoreButton");
    const facts = document.getElementById("tourFacts");

    const hiddenFacts = facts.classList.toggle("hidden");

    if(hiddenFacts)
    {
        button.textContent = "Learn more";
        button.setAttribute("aria-expanded", "false");
    }
    else
    {
        button.textContent = "Show less";
        button.setAttribute("aria-expanded", "true");
    }

    learnMoreButton.addEventListener("click", toggleTourFacts);
}

function checkContactForm()
{
    document.querySelector(".submitmessage").textContent = "Submit successful!";
}