import { describe, expect, it } from "vitest";
import { imageSourceFromUrl } from "./imageSource";

describe("imageSourceFromUrl", () => {
	it("recovers the file path from a path-in-pathname asset URL", () => {
		expect(
			imageSourceFromUrl("marky-asset://local/%2FUsers/me/My%20Notes/a.png"),
		).toEqual({ kind: "file", path: "/Users/me/My Notes/a.png" });
	});
	it("prefers the path query parameter", () => {
		expect(
			imageSourceFromUrl("marky-asset://local/x?path=%2FUsers%2Fme%2Fa.png"),
		).toEqual({ kind: "file", path: "/Users/me/a.png" });
	});
	it("returns linked images as remote addresses", () => {
		expect(imageSourceFromUrl("https://example.com/a.png")).toEqual({
			kind: "remote",
			url: "https://example.com/a.png",
		});
	});
	it("ignores unsupported or invalid URLs", () => {
		expect(imageSourceFromUrl("data:image/png;base64,AAAA")).toBeNull();
		expect(imageSourceFromUrl("not a url")).toBeNull();
	});
});
