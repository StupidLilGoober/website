const USER_ID = "1246426621641101363"
const URL = "wss://api.lanyard.rest/socket"

const ws = new WebSocket(URL)
const presenceElement = document.getElementById("lanyard-presence")

let heartbeatInterval

ws.onopen = () => {
  console.log("Opened up Lanyard")
}

ws.onmessage = (event) => {
  const packet = JSON.parse(event.data)

  console.log(packet)

  if (packet.op === 1) {
    const heartbeat = packet.d.heartbeat_interval

    ws.send(JSON.stringify({
      op: 2,
      d: {
        subscribe_to_id: `${USER_ID}`
      }
    }))

    heartbeatInterval = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          op: 3
        }))
      }
    }, heartbeat)

    console.log("Heartbeat interval:", heartbeat)
  }

  if (packet.op === 0) {
    let presence = packet.d

    if (!presence) return

    if (presence.spotify != null) {
      presenceElement.innerHTML = `
        <hr>
        <div align="center">
          <p>Currently listening to...</p>
          <a href="https://open.spotify.com/track/${presence.spotify.track_id}">
            <img src="${presence.spotify.album_art_url}" width="145">
          </a>
          <p>${presence.spotify.song}</p>
          <p><em>${presence.spotify.artist}</em></p>
        </div>
      `
    } else {
      presenceElement.innerHTML = ""
    }
  }
}

ws.onerror = (error) => {
  console.log("Error:", error)
}

ws.onclose = () => {
  console.log("Connection closed")

  clearInterval(heartbeatInterval)
}
