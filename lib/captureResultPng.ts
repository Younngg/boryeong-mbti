import { toPng } from "html-to-image";

type ToPngOptions = NonNullable<Parameters<typeof toPng>[1]>;

const baseOpts: ToPngOptions = {
  cacheBust: true,
  backgroundColor: "#ffffff",
  skipFonts: true,
  style: { transform: "none" },
};

/**
 * PNG 저장 시 인물 사진 블록·img 제외.
 * 주의: clone 과정에서 #text 등 비-Element 노드에도 filter가 호출되므로 Element만 검사한다.
 */
function excludePortraitFromCapture(node: Node): boolean {
  if (!(node instanceof Element)) return true;
  if (node.hasAttribute("data-capture-hide")) return false;
  if (node instanceof HTMLImageElement) return false;
  return true;
}

export async function captureElementToPng(el: HTMLElement, pixelRatio: number): Promise<string> {
  const tryPng = (opts: ToPngOptions) =>
    toPng(el, {
      ...baseOpts,
      filter: excludePortraitFromCapture,
      ...opts,
    });

  try {
    return await tryPng({ pixelRatio });
  } catch {
    return await tryPng({ pixelRatio: Math.min(2, pixelRatio) });
  }
}
