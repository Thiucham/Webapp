export function downloadFile(file: File): void {
  const url = URL.createObjectURL(file);

  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = file.name;

  anchor.click();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

export async function sharePdfFile(
  file: File,
  title: string
): Promise<string> {
  if (
    typeof navigator.share === "function" &&
    typeof navigator.canShare === "function" &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title,
        files: [file],
      });

      return "Share completed";
    } catch (err) {
      if ((err as DOMException)?.name === "AbortError") {
        return "Share cancelled";
      }
    }
  }

  downloadFile(file);
  return "Downloaded PDF file";
}

export async function shareTextOrCopy(
  url: string,
  title: string
): Promise<string> {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title, url });
      return "Share completed";
    } catch (err) {
      if ((err as DOMException)?.name === "AbortError") {
        return "Share cancelled";
      }
    }
  }

  await navigator.clipboard.writeText(url);
  return "Link copied to clipboard";
}
