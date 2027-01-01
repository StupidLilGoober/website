/* HEADER */

const header = document.getElementById("header")

header.innerHTML = `
<span>contact@domkolp.com</span> -
<span>
  <a href="/index.html">Home</a>
  <a href="/blog/index.html">Blog</a>
  <a href="/projects/index.html">Projects</a>
  <a href="/socials/index.html">Socials</a>
  <a href="/no-ai/index.html">No AI</a>
  <a href="/assets/rss/blog.rss">RSS</a>
</span>
`

/* BACKGROUND */

const background = document.getElementById("background")

background.inert = true

const width = 256
const height = 224

let bg_array_old = []
let bg_array_new = []

for (let i = 0; i < width * height; i++) {
  bg_array_old.push(Math.random() < 0.3 ? "\\" : " ")
}

function update_bg() {
  bg_array_new = []

  for (let i = 0; i < width * height; i++) {
    if (bg_array_old[i] == "\\") {
      bg_array_new.push(" ")
    } else {
      bg_array_new.push("\\")
    }
  }

  background.innerText = bg_array_new.join("")

  bg_array_old = bg_array_new
}

update_bg()
setInterval(update_bg, 200)

/* CODE BLOCKS */

const code_blocks = document.getElementsByTagName("code")

for (const el of code_blocks) {
  el.addEventListener("click", () => {
    navigator.clipboard.writeText(el.innerText)
    alert(`Copied "${el.innerText}" to clipboard`)
  })
}
