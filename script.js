const goalButton = document.querySelector("#goalButton");
const goalDetails = document.querySelector("#goalDetails");

goalButton.addEventListener("click", () => {
    const detailsAreHidden = goalDetails.hidden;
    goalDetails.hidden = !detailsAreHidden;
    goalButton.textContent = detailsAreHidden
    ? "Hide my DevOps interests"
    : "Show my DevOps interests";
});