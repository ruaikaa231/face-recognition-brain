import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'tachyons';
////////////////////////////////////// Google Gemini
import { pipeline } from '@huggingface/transformers';
import './mockHfFetch';

let detectorPromise = null;
const originalFetch = window.fetch;

window.fetch = async (url, options) => {
  // Intercept only the Hugging Face DETR request from App.jsx
  if (typeof url === 'string' && url.includes('router.huggingface.co/hf-inference/models/facebook/detr-resnet-50')) {
    if (!detectorPromise) {
      detectorPromise = pipeline('object-detection', 'Xenova/detr-resnet-50');
    }

    const detector = await detectorPromise;
    const blobUrl = URL.createObjectURL(options.body);
    const result = await detector(blobUrl, { threshold: 0.5 });
    URL.revokeObjectURL(blobUrl);

    // Return a standard Response object so `await apiResponse.json()` in App.jsx works untouched
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Let all other fetch() calls (like fetching the imageUrl or your backend) run normally
  return originalFetch(url, options);
};

//////////////////////////////////////

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
