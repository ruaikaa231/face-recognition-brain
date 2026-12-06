// ALL from google

import { pipeline, env } from '@huggingface/transformers';

env.allowLocalModels = false;

let detector = null;
const originalFetch = window.fetch;

// Intercept all fetch() calls in the app
window.fetch = async (...args) => {
  const url = typeof args[0] === 'string' ? args[0] : args[0]?.url || '';

  // Only intercept calls going to Hugging Face's paid inference router
  if (url.includes('router.huggingface.co/hf-inference/models/facebook/detr-resnet-50')) {
    if (!detector) {
      console.log('Loading local DETR model (first run takes ~10s)...');
      detector = await pipeline('object-detection', 'Xenova/detr-resnet-50');
    }

    // Extract the imageBlob that onButtonSubmit passed into fetch(..., { body: imageBlob })
    const imageBlob = args[1]?.body;
    const objectUrl = URL.createObjectURL(imageBlob);

    try {
      const detections = await detector(objectUrl);
      // Return a fake Response object so `await apiResponse.json()` works unchanged!
      return new Response(JSON.stringify(detections), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  // Let all other fetch() calls (like fetching the initial imageUrl) run normally
  return originalFetch(...args);
};
