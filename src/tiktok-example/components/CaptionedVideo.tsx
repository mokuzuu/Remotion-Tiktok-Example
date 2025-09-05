import {
	AbsoluteFill,
	OffthreadVideo,
	Sequence,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import SubtitlePage from "./SubtitlePage";
import { memo, useMemo } from "react";
import { VideoInputProps } from "../types";

const OffthreadVideoComp = memo(
	({
		sections,
		videoUrl,
	}: {
		sections: VideoInputProps["sections"];
		videoUrl: string;
	}) => {
		const frame = useCurrentFrame();

		const startFrom = useMemo(() => {
			if (sections.length === 0) {
				return 0;
			}
			let summedUpDurations = 0;
			for (const section of sections) {
				summedUpDurations += section.endAt - section.startFrom;
				if (summedUpDurations > frame) {
					return section.endAt - summedUpDurations;
				}
			}

			return null;
		}, [frame, sections]);

		if (typeof startFrom !== "number") {
			return null;
		}

		return (
			<OffthreadVideo
				startFrom={startFrom}
				style={{ objectFit: "contain" }}
				src={videoUrl}
			/>
		);
	},
);

// How many captions should be displayed at a time?
// Try out:
// - 1500 to display a lot of words at a time
// - 200 to only display 1 word at a time
const SWITCH_CAPTIONS_EVERY_MS = 200;

export const CaptionedVideo = ({
	videoUrl,
	pages,
	sections,
}: VideoInputProps) => {
	const { fps } = useVideoConfig();

	return (
		<div style={{ width: "100%", height: "100%" }}>
			<AbsoluteFill style={{ width: "100%", height: "100%" }}>
				<AbsoluteFill>
					<OffthreadVideoComp sections={sections} videoUrl={videoUrl} />
				</AbsoluteFill>
				{pages.map((page, index) => {
					const nextPage = pages[index + 1] ?? null;
					const subtitleStartFrame = (page.startMs / 1000) * fps;
					const subtitleEndFrame = Math.min(
						nextPage
							? (nextPage.startMs / 1000) * fps
							: Number.POSITIVE_INFINITY,
						subtitleStartFrame + SWITCH_CAPTIONS_EVERY_MS,
					);
					const durationInFrames = subtitleEndFrame - subtitleStartFrame;
					if (durationInFrames <= 0) {
						return null;
					}

					return (
						<Sequence
							// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
							key={index}
							from={subtitleStartFrame}
							durationInFrames={durationInFrames}
						>
							{/* biome-ignore lint/suspicious/noArrayIndexKey: <explanation> */}
							<SubtitlePage key={index} page={page} />
						</Sequence>
					);
				})}
			</AbsoluteFill>
		</div>
	);
};
