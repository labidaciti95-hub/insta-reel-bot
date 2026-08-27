const axios = require('axios');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const KLING_API = 'https://api.klingai.com/v1';

const motionTemplates = [
  { name: 'slow-pan-left', prompt: 'Slow gentle pan from right to left across the scene' },
  { name: 'slow-zoom-in', prompt: 'Cinematic push-in zoom toward the subject, 10-15% magnification' },
  { name: 'dolly-rotate', prompt: 'Forward camera motion while rotating around the subject' },
  { name: 'vertical-rise', prompt: 'Upward ascending camera movement' },
  { name: 'depth-shift', prompt: 'Subtle depth-based motion with focus shift' }
];

// Poll for Kling job completion
async function pollKlingJob(jobId, maxAttempts = 60) {
  const apiKey = process.env.KLING_API_KEY;
  
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const response = await axios.get(
        `${KLING_API}/videos/status/${jobId}`,
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'accept': 'application/json'
          }
        }
      );
      
      const status = response.data.status;
      
      if (status === 'succeeded' && response.data.video_url) {
        return { success: true, videoUrl: response.data.video_url, duration: response.data.duration };
      } else if (status === 'failed') {
        return { success: false, error: 'Video generation failed', details: response.data.error };
      }
      
      console.log(`[${jobId}] Status: ${status}, attempt ${i + 1}/${maxAttempts}`);
      
      // Wait 10 seconds before next poll
      await new Promise(resolve => setTimeout(resolve, 10000));
    } catch (error) {
      console.error(`Poll error for ${jobId}:`, error.message);
      if (i === maxAttempts - 1) {
        return { success: false, error: 'Max polling attempts reached' };
      }
    }
  }
  
  return { success: false, error: 'Job timed out' };
}

// Submit image to Kling for animation
async function animateWithKling(imagePath, motionIndex) {
  const apiKey = process.env.KLING_API_KEY;
  const motion = motionTemplates[motionIndex % motionTemplates.length];
  
  try {
    // Read image file
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    
    console.log(`Submitting ${path.basename(imagePath)} with motion: ${motion.name}`);
    
    // Submit video generation job
    const response = await axios.post(
      `${KLING_API}/videos/generate`,
      {
        image_source: base64Image,
        image_source_type: 'base64',
        duration: 5, // 5 seconds per video
        motion_direction: motion.name,
        aspect_ratio: '9:16', // Instagram Reels format
        quality: 'standard',
        use_unlim: true // UNLIMITED MODE - uses free trial allowance
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'accept': 'application/json'
        }
      }
    );
    
    if (response.data && response.data.job_id) {
      return { success: true, jobId: response.data.job_id, motion: motion.name };
    } else {
      return { success: false, error: 'No job ID returned' };
    }
  } catch (error) {
    console.error(`Error submitting to Kling:`, error.response?.data || error.message);
    return { success: false, error: error.message };
  }
}

// Download video from URL
async function downloadVideo(videoUrl, outputPath) {
  try {
    const response = await axios.get(videoUrl, { responseType: 'arraybuffer' });
    fs.writeFileSync(outputPath, response.data);
    console.log(`✓ Saved video: ${outputPath}`);
    return true;
  } catch (error) {
    console.error(`Error downloading video:`, error.message);
    return false;
  }
}

// Main execution
async function main() {
  console.log('Starting Kling batch animation...');
  
  // Find all generated images
  const reelsDir = 'reels';
  const niches = ['mindful', 'hustle', 'adventure', 'growth', 'resilience'];
  const imageFiles = [];
  let motionIndex = 0;
  
  for (const niche of niches) {
    const nicheDir = path.join(reelsDir, niche);
    if (fs.existsSync(nicheDir)) {
      const files = fs.readdirSync(nicheDir)
        .filter(f => f.endsWith('.jpg') && !f.includes('-quote'))
        .map(f => path.join(nicheDir, f));
      imageFiles.push(...files);
    }
  }
  
  console.log(`Found ${imageFiles.length} images to animate`);
  
  if (imageFiles.length === 0) {
    console.log('No images found. Run generate-daily-reels.js first.');
    return;
  }
  
  const jobs = [];
  
  // Submit all images for animation (batch mode)
  for (const imagePath of imageFiles) {
    const result = await animateWithKling(imagePath, motionIndex);
    motionIndex++;
    
    if (result.success) {
      jobs.push({
        imagePath,
        jobId: result.jobId,
        motion: result.motion,
        status: 'submitted'
      });
      console.log(`✓ Submitted: ${path.basename(imagePath)}`);
    } else {
      console.log(`✗ Failed to submit: ${path.basename(imagePath)}`);
    }
    
    // Rate limiting: wait 1 second between submissions
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log(`\nSubmitted ${jobs.length} jobs. Polling for completion...`);
  
  // Poll all jobs
  const completedVideos = [];
  
  for (const job of jobs) {
    console.log(`\nPolling ${job.imagePath}...`);
    const pollResult = await pollKlingJob(job.jobId);
    
    if (pollResult.success) {
      const videoPath = job.imagePath.replace('.jpg', '.mp4');
      const downloaded = await downloadVideo(pollResult.videoUrl, videoPath);
      
      if (downloaded) {
        completedVideos.push({
          imageSource: job.imagePath,
          videoPath,
          motion: job.motion,
          duration: pollResult.duration
        });
        console.log(`✓ Completed: ${path.basename(videoPath)}`);
      }
    } else {
      console.log(`✗ Failed: ${pollResult.error}`);
    }
  }
  
  // Save animation log
  const logPath = `reels/kling-animation-log-${new Date().toISOString().split('T')[0]}.json`;
  fs.writeFileSync(logPath, JSON.stringify({
    timestamp: new Date().toISOString(),
    submitted: jobs.length,
    completed: completedVideos.length,
    videos: completedVideos
  }, null, 2));
  
  console.log(`\n✅ Animation complete: ${completedVideos.length}/${jobs.length} videos ready`);
  console.log(`Log saved to ${logPath}`);
  
  // Print final paths for Instagram scheduling
  console.log('\n📱 Ready for Instagram:');
  for (const video of completedVideos) {
    console.log(`  ${path.relative('.', video.videoPath)}`);
  }
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
