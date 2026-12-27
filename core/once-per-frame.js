/*
 * oncePerFrame(fn): fn runs at most once per animation frame, however many times request() is called before it. For
 * work that many events ask for at once (scroll, mutations, pointer moves): request() each time, and fn runs once with
 * the latest state. cancel() drops a run that is waiting for its frame; a later request() starts over.
 * @param {() => void} fn
 * @returns {{ request: () => void, cancel: () => void }}
 */
const oncePerFrame = (fn) => {
  let frame = 0;
  return {
    request() {
      frame ||= requestAnimationFrame(() => { frame = 0; fn(); });
    },
    cancel() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
};

export { oncePerFrame };
