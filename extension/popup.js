document.getElementById("getTranscript").addEventListener("click", async () => {

let [tab] = await chrome.tabs.query({active:true,currentWindow:true})

let url = tab.url

console.log("URL:",url)

let videoId = new URL(url).searchParams.get("v")

console.log("Video ID:",videoId)

if(!videoId){
document.getElementById("output").value="Open a YouTube video first"
return
}

let response = await fetch("http://127.0.0.1:5000/transcript?video_id="+videoId)

let data = await response.json()

document.getElementById("output").value=data.transcript || data.message

})