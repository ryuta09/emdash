/**
 * Runtime half of the timeline plugin: adds a "経歴タイムライン" block to the
 * Portable Text editor. The site renders it with src/components/Timeline.astro.
 */
import { definePlugin } from "emdash";

export function createPlugin() {
	return definePlugin({
		id: "timeline",
		version: "0.1.0",
		admin: {
			portableTextBlocks: [
				{
					type: "timeline",
					label: "経歴タイムライン",
					description: "期間・タイトル・説明を縦に並べるタイムライン",
					fields: [
						{
							type: "repeater",
							action_id: "items",
							label: "項目",
							item_label: "項目",
							fields: [
								{
									type: "text_input",
									action_id: "period",
									label: "期間",
									placeholder: "2023.04 – 2026.04",
								},
								{ type: "text_input", action_id: "title", label: "タイトル" },
								{
									type: "text_input",
									action_id: "body",
									label: "説明",
									multiline: true,
								},
								{ type: "toggle", action_id: "current", label: "現在（ドットを強調）" },
							],
						},
					],
				},
			],
		},
	});
}

export default createPlugin;
