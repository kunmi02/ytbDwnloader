const express = require('express');
const YTDlpWrap = require('yt-dlp-wrap').default;
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize yt-dlp with binary path
const ytDlpPath = path.join(__dirname, 'yt-dlp');
const ytDlpWrap = new YTDlpWrap(ytDlpPath);

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.post('/download', async (req, res) => {
    let outputPath = null;
    
    try {
        const videoUrl = req.body.url;
        
        // Validate YouTube URL
        if (!videoUrl || !videoUrl.includes('youtube.com') && !videoUrl.includes('youtu.be')) {
            return res.status(400).send('Invalid YouTube URL');
        }

        console.log('Fetching video info...');
        // Get video info
        const videoInfo = await ytDlpWrap.getVideoInfo(videoUrl);
        const title = videoInfo.title.replace(/[^\w\s-]/gi, '').trim();
        const filename = `${title}.mp4`;
        
        // Create downloads directory if it doesn't exist
        const downloadsDir = path.join(__dirname, 'downloads');
        if (!fs.existsSync(downloadsDir)) {
            fs.mkdirSync(downloadsDir);
        }

        // Use a template for yt-dlp to handle the filename
        const outputTemplate = path.join(downloadsDir, '%(title)s.%(ext)s');
        
        console.log('Starting download...');
        // Download the video
        await ytDlpWrap.execPromise([
            videoUrl,
            '-f', 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/mp4/best',
            '--merge-output-format', 'mp4',
            '-o', outputTemplate,
            '--no-playlist'
        ]);

        console.log('Download complete, looking for file...');
        
        // Find the downloaded file
        const files = fs.readdirSync(downloadsDir);
        if (files.length === 0) {
            throw new Error('No file was downloaded');
        }
        
        // Get the most recently created file
        const downloadedFile = files
            .map(f => ({
                name: f,
                path: path.join(downloadsDir, f),
                time: fs.statSync(path.join(downloadsDir, f)).mtime.getTime()
            }))
            .sort((a, b) => b.time - a.time)[0];
        
        outputPath = downloadedFile.path;
        console.log('Found file:', outputPath);

        // Send the file
        res.download(outputPath, downloadedFile.name, (err) => {
            if (err) {
                console.error('Error sending file:', err);
            }
            // Delete the file after sending
            if (outputPath && fs.existsSync(outputPath)) {
                fs.unlink(outputPath, (unlinkErr) => {
                    if (unlinkErr) console.error('Error deleting file:', unlinkErr);
                    else console.log('File deleted successfully');
                });
            }
        });

    } catch (error) {
        console.error('Error:', error);
        
        // Clean up if file exists
        if (outputPath && fs.existsSync(outputPath)) {
            fs.unlinkSync(outputPath);
        }
        
        res.status(500).send('Error downloading video. Please check the URL and try again.');
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
