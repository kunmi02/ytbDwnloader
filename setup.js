const YTDlpWrap = require('yt-dlp-wrap').default;
const path = require('path');

async function setup() {
    try {
        console.log('Downloading yt-dlp binary...');
        const ytDlpWrap = new YTDlpWrap();
        const binaryPath = path.join(__dirname, 'yt-dlp');
        
        await YTDlpWrap.downloadFromGithub(binaryPath);
        console.log('yt-dlp binary downloaded successfully!');
        console.log('You can now run: npm start');
    } catch (error) {
        console.error('Error downloading yt-dlp:', error);
    }
}

setup();
