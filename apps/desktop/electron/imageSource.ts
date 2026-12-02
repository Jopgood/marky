export type ImageSource =
	| { kind: "file"; path: string }
	| { kind: "remote"; url: string };

/** Classifies an image's `src` URL as a local file (marky-asset://) or a linked address. */
export function imageSourceFromUrl(srcURL: string): ImageSource | null {
	let url: URL;
	try {
		url = new URL(srcURL);
	} catch {
		return null;
	}
	if (url.protocol === "http:" || url.protocol === "https:") {
		return { kind: "remote", url: srcURL };
	}
	if (url.protocol === "marky-asset:") {
		const queryPath = url.searchParams.get("path");
		if (queryPath) return { kind: "file", path: queryPath };
		try {
			const encoded = url.pathname.startsWith("/")
				? url.pathname.slice(1)
				: url.pathname;
			const decoded = decodeURIComponent(encoded);
			return decoded ? { kind: "file", path: decoded } : null;
		} catch {
			return null;
		}
	}
	return null;
}
