const axios = require('axios');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const HIGGSFIELD_API = 'https://api.higgsfield.ai/v1';
const ANTHROPIC_API = 'https://api.anthropic.com/v1';

const niches = [
  {
    name: 'mindful',
    title: 'Mindful Moments',
    style: 'Deep night sky with dense stars, lone figure sitting on rooftop/vehicle, contemplative pose, warm interior glow, cool cosmic blue backdrop, serene mood, cinematic lighting, 35mm film look'
  },
  {
    name: 'hustle',
    title: 'Hustle & Ambition',
    style: 'Golden-hour sunrise over urban rooftop, silhouette of person in power pose facing the horizon, motion blur suggesting upward momentum, warm amber light, energetic, cinematic 4K'
  },
  {
    name: 'adventure',
    title: 'Adventure & Travel',
    style: 'Vibrant landscape with explorer/figure in frame, saturated warm colors, golden hour, wide vista shot, freedom and wanderlust energy, cinematic depth of field, travel photography aesthetic'
  },
  {
    name: 'growth',
    title: 'Growth Mindset',
    style: 'Upward-moving composition: person climbing or seedling becoming tree. Ascending camera movement implied. Light increasing from bottom to top. Transformation energy. Cinematic.'
  },
  {
    name: 'resilience',
    title: 'Resilience & Grit',
    style: 'Dramatic stormy sky breaking into golden light, person standing resilient in foreground, weathered but strong, cinematic storm lighting, overcoming metaphor, powerful moment'
  }
];

// Generate unique quote prompt based on day and niche
async function generateQuotePrompt(nicheIndex) {
  const niche = niches[nicheIndex];
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  
  const quotePrompts = {
    mindful: [
      'A philosophical quote about life perspective and presence',
      'A mindfulness quote about being present in the moment',
      'A quote about inner peace and self-reflection',
      'A quote about accepting what we cannot change',
      'A quote about finding truth in silence'
    ],
    hustle: [
      'A motivational quote about hard work and persistence',
      'A quote about discipline and focus',
      'A quote about turning limitations into advantages',
      'A quote about early morning success habits',
      'A quote about action over intention'
    ],
    adventure: [
      'A travel quote about exploration and discovery',
      'A quote about expanding horizons',
      'A quote about adventure and taking risks',
      'A quote about collecting experiences',
      'A quote about stepping into the unknown'
    ],
    growth: [
      'A quote about personal growth and self-improvement',
      'A quote about comfort zones and challenges',
      'A quote about infinite potential',
      'A quote about mastery and practice',
      'A quote about continuous learning'
    ],
    resilience: [
      'A quote about overcoming adversity',
      'A quote about strength through struggle',
      'A quote about comebacks',
      'A quote about pain and growth',
      'A quote about resilience and grit'
    ]
  };

  const promptList = quotePrompts[niche.name];
  const selectedPrompt = promptList[dayOfYear % promptList.length];
  
  return selectedPrompt;
}

// Call Claude API to generate a natural quote
async function generateQuote(nicheIndex) {
  const niche = niches[nicheIndex];
  const quotePrompt = await generateQuotePrompt(nicheIndex);
  
  try {
    const response = await axios.post(
      `${ANTHROPIC_API}/messages`,
      {
        model: 'claude-opus-4-6',
        max_tokens: 100,
        messages: [
          {
            role: 'user',
            content: `Generate a short, impactful quote (under 15 words) for the "${niche.title}" niche about: ${quotePrompt}. Return ONLY the quote, no attribution.`
          }
        ]
      },
      {
        headers: {
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'content-type': 'application/json'
        }
      }
    );
    
    return response.data.content[0].text.trim();
  } catch (error) {
    console.error(`Error generating quote for ${niche.name}:`, error.message);
    return `${niche.title} - Day ${new Date().getDate()}`;
  }
}

// Generate image via Higgsfield with unlimited mode
async function generateImage(nicheIndex, quote) {
  const niche = niches[nicheIndex];
  const date = new Date().toISOString().split('T')[0];
  
  const seedreamPrompt = `${niche.style}. Professional cinematic photography. 9:16 aspect ratio optimized for Instagram Reels.`;
  
  try {
    console.log(`Generating image for ${niche.title}...`);
    
    const response = await axios.post(
      `${HIGGSFIELD_API}/images/generate`,
      {
        model: 'seedream_5',
        prompt: seedreamPrompt,
        aspect_ratio: '9:16',
        use_unlim: true // UNLIMITED MODE - uses free trial allowance
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.HIGGSFIELD_API_KEY}`,
          'content-type': 'application/json'
        }
      }
    );
    
    if (response.data && response.data.images && response.data.images.length > 0) {
      const imageUrl = response.data.images[0].url;
      const imagePath = path.join('reels', niche.name, `${date}-${Math.random().toString(36).substring(7)}.jpg`);
      
      // Download image
      const imageResponse = await axios.get(imageUrl, { responseType: 'arraybuffer' });
      fs.writeFileSync(imagePath, imageResponse.data);
      
      // Save quote to text file alongside image
      const quotePath = imagePath.replace('.jpg', '-quote.txt');
      fs.writeFileSync(quotePath, quote);
      
      console.log(`✓ Saved ${niche.title}: ${imagePath}`);
      return { success: true, imagePath, quote, jobId: response.data.job_id };
    }
    
    return { success: false, error: 'No images in response' };
  } catch (error) {
    console.error(`Error generating image for ${niche.name}:`, error.response?.data || error.message);
    return { success: false, error: error.message };
  }
}

// Main execution
async function main() {
  console.log(`Starting daily reel generation for ${new Date().toISOString()}`);
  
  const results = [];
  
  // Generate one image per niche (5 total per day)
  for (let i = 0; i < niches.length; i++) {
    const quote = await generateQuote(i);
    console.log(`Quote for ${niches[i].title}: "${quote}"`);
    
    const result = await generateImage(i, quote);
    results.push(result);
    
    // Rate limiting: wait 2 seconds between requests
    if (i < niches.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  // Summary
  const successful = results.filter(r => r.success).length;
  console.log(`\n✅ Generation complete: ${successful}/${results.length} images generated`);
  
  // Save generation log
  const logPath = `reels/generation-log-${new Date().toISOString().split('T')[0]}.json`;
  fs.writeFileSync(logPath, JSON.stringify({
    timestamp: new Date().toISOString(),
    niches: niches.map(n => n.name),
    results,
    summary: {
      total: results.length,
      successful,
      failed: results.length - successful
    }
  }, null, 2));
  
  console.log(`Log saved to ${logPath}`);
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
