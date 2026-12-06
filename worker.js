// Image recognition in the background, so the 13 MB OpenCV build blocks the
// UI neither while loading nor while computing.
importScripts('vendor/opencv.js', 'detect.js');

// OpenCV.js 5 sets self.cv to a promise of the initialised module.
const ready = Promise.resolve(self.cv).then((cv) => {
  self.cv = cv;
  postMessage({ type: 'ready' });
});

self.onmessage = async (e) => {
  const { id, image } = e.data;
  await ready;
  try {
    postMessage({ type: 'result', id, coins: detectCoins(self.cv, image) });
  } catch (err) {
    postMessage({ type: 'error', id, message: String(err?.message ?? err) });
  }
};
