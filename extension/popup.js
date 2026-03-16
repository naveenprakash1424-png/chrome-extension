document.getElementById("getTranscript").addEventListener("click", async () => {

let output = document.getElementById("output")
output.value = "Loading..."

let [tab] = await chrome.tabs.query({active:true,currentWindow:true})

let url = tab.url
let videoId = new URL(url).searchParams.get("v")

if(!videoId){
    output.value = "Open a YouTube video first"
    return
}

try {
    let response = await fetch("http://127.0.0.1:5000/transcript?video_id="+videoId)
    let data = await response.json()

    output.value = data.transcript || data.message

} catch (err) {
    output.value = "Error: " + err.message
}

})