const today = new Date()
const day = today.getDate()

const messages = ["Nop, todavía no", "Todavía no es", "Fijate mañana"]

const message =
  day === 29
    ? "ES 29 DE ÑOQUIS!"
    : messages[Math.floor(Math.random() * messages.length)]

document.getElementById("message").textContent = message
