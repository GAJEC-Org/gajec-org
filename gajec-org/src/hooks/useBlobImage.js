import { useEffect, useState } from "react";

export default function useBlobImage(src) {
  const [blobUrl, setBlobUrl] = useState(null);

  useEffect(() => {
    if (!src) return undefined;

    let objectUrl = null;
    const controller = new AbortController();

    fetch(src, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Image request failed: ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob);
        setBlobUrl(objectUrl);
      })
      .catch(() => setBlobUrl(null));

    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setBlobUrl(null);
    };
  }, [src]);

  return blobUrl;
}
