import { useStoreValue } from "@simplestack/store/react";
import { useCompactWindow } from "../lib/layout";
import { sidebarOpenStore } from "../store/state";
import { tabsStore } from "../store/tabStore";

const EDGE = "M.5 5 V4.5 Q.5 .5 4.5 .5 H5";

/**
 * Rounds the content pane's top-left corner where the title bar divider meets
 * the sidebar border. When the first tab is selected its outline already joins
 * the sidebar border in a straight line, so the corner stays square there.
 */
export function ContentCorner() {
	const sidebarOpen = useStoreValue(sidebarOpenStore);
	const compact = useCompactWindow();
	const firstTabActive = useStoreValue(
		tabsStore,
		(tabs) => tabs.order.length > 0 && tabs.order[0] === tabs.activeTabId,
	);
	if (!sidebarOpen || compact || firstTabActive) return null;
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 5 5"
			className="pointer-events-none absolute top-0 z-20 size-[5px]"
			style={{ insetInlineStart: "calc(var(--sidebar-width, 220px) - 1px)" }}
		>
			<path d={`${EDGE} V0 H0 Z`} fill="var(--sidebar)" />
			<path d={EDGE} fill="none" stroke="var(--border)" />
		</svg>
	);
}
