from flask import Flask, request, jsonify
from youtube_transcript_api import YouTubeTranscriptApi
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/transcript", methods=["GET"])
def transcript():
    video_id = request.args.get("video_id")

    try:

        ytt = YouTubeTranscriptApi()
        transcript_data = ytt.fetch(video_id)
        text = " ".join([item.text for item in transcript_data])
        return jsonify({
            "status": "success",
            "transcript": text
        })

    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        })

if __name__ == "__main__":
    app.run(port=5000)