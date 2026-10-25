export async function shareAchievement(options: {
  title: string;
  text: string;
  url?: string;
}): Promise<boolean> {
  const shareUrl = options.url || window.location.href;
  const shareData = {
    title: options.title,
    text: options.text,
    url: shareUrl,
  };

  if (typeof navigator !== 'undefined' && navigator.share && navigator.canShare && navigator.canShare(shareData)) {
    try {
      await navigator.share(shareData);
      return true;
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        console.warn('Share failed, using fallback', err);
      }
    }
  }

  // Fallback: Copy formatted summary to clipboard
  try {
    const fullText = `${options.title}\n${options.text}\n${shareUrl}`;
    await navigator.clipboard.writeText(fullText);
    return false; // indicates fallback copied
  } catch (err) {
    console.error('Clipboard copy failed', err);
    return false;
  }
}
