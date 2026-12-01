
import { animate, scroll } from "https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm"

const items = document.querySelectorAll(".img-container")

scroll(
    animate(".img-group", {
        transform: ["none", `translateX(-${items.length - 1}00vw)`],
    }),
    { target: document.querySelector(".img-group-container") }
)

scroll(animate(".progress", { scaleX: [0, 1] }), {
    target: document.querySelector(".img-group-container"),
})
