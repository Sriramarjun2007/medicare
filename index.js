function updateDateTime() {
    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const date = now.toLocaleDateString("en-IN", options);
    const time = now.toLocaleTimeString("en-IN");

    document.getElementById("datetime").innerHTML =
        `${date} | ${time}`;
}

updateDateTime();
setInterval(updateDateTime, 1000);
const sidebarItems = document.querySelectorAll(".keys");
sidebarItems.forEach((item) => {
    item.addEventListener("click", () => {
        sidebarItems.forEach((i) => {
            i.style.backgroundColor = "";
            i.querySelector("a").style.color = "";
        });

        item.style.backgroundColor = "#0ea5e9";
        item.querySelector("a").style.color = "white";
    });
});
sidebarItems[0].style.backgroundColor = "#0ea5e9";
sidebarItems[0].querySelector("a").style.color = "white";