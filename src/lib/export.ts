import { toBlob } from 'html-to-image';
import type { ExportFormat } from './types';

export const EXPORT_FORMATS: ExportFormat[] = [
  {
    id: 'story',
    label: 'Story',
    ratio: '9:16',
    w: 1080,
    h: 1920,
    dw: 342,
    dh: 608,
    hint: 'Instagram and TikTok stories',
  },
  {
    id: 'square',
    label: 'Square',
    ratio: '1:1',
    w: 1080,
    h: 1080,
    dw: 540,
    dh: 540,
    hint: 'Instagram and LinkedIn posts',
  },
  {
    id: 'wide',
    label: 'Wide',
    ratio: '4:3',
    w: 1440,
    h: 1080,
    dw: 720,
    dh: 540,
    hint: 'X, Reddit, and slide decks',
  },
];

export async function rasterizeNodeToPng(
  node: HTMLElement,
  format: ExportFormat,
): Promise<Blob> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const scale = format.w / format.dw;
  const options = {
    width: format.w,
    height: format.h,
    pixelRatio: 1,
    style: {
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
      width: `${format.dw}px`,
      height: `${format.dh}px`,
      position: 'static',
      left: '0',
      top: '0',
      opacity: '1',
    },
  };

  const isSafari = /^((?!chrome|android|crios|fxios).)*safari/i.test(
    navigator.userAgent,
  );
  const passes = isSafari ? 3 : 1;
  let blob: Blob | null = null;

  for (let i = 0; i < passes; i += 1) {
    blob = await toBlob(node, options);
  }

  if (!blob) {
    throw new Error('Could not generate the image.');
  }
  return blob;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      textarea.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
