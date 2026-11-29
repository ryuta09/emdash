import CodeBlock from "../components/CodeBlock.astro";
import Timeline from "../components/Timeline.astro";

/** Block overrides passed to <PortableText components={...}> */
export const portableTextComponents = {
	type: {
		code: CodeBlock,
		timeline: Timeline,
	},
};
