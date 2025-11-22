# YouTube Video Downloader

A simple Node.js web application to download YouTube videos using yt-dlp.

## Features

- Download YouTube videos in MP4 format
- Clean and modern web interface
- Automatic video quality selection (best available)
- Downloads are automatically cleaned up after sending

## Installation

1. Install dependencies:
```bash
npm install
```

2. Download the yt-dlp binary:
```bash
npm run setup
```

## Usage

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Paste a YouTube URL and click "Download"

## Requirements

- Node.js (v14 or higher)
- npm
- ffmpeg (for merging video and audio streams)

### Installing ffmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install ffmpeg
```

**Windows:**
Download from [ffmpeg.org](https://ffmpeg.org/download.html) or use chocolatey:
```bash
choco install ffmpeg
```

## How it works

This application uses:
- **Express.js** - Web server framework
- **yt-dlp-wrap** - Node.js wrapper for yt-dlp (the most reliable YouTube downloader)
- **EJS** - Template engine for the frontend

The yt-dlp tool is much more reliable than other JavaScript-based solutions as it's actively maintained and handles YouTube's frequent changes.

## Troubleshooting

If you encounter any issues:

1. Make sure you've run `npm run setup` to download the yt-dlp binary
2. Check that the `yt-dlp` file exists in the project directory
3. Ensure you have a stable internet connection
4. Try updating yt-dlp by running `npm run setup` again

## License

ISC
