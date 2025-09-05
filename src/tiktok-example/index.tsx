import { Player, PlayerRef } from "@remotion/player"
import { CaptionedVideo } from "./components/CaptionedVideo"
import { useRef } from "react";
import { Caption, createTikTokStyleCaptions } from "@remotion/captions";

const captions: Caption[] = [
  {
    text: 'Using',
    startMs: 40,
    endMs: 300,
    timestampMs: 200,
    confidence: null,
  },
  {
    text: " Remotion's",
    startMs: 300,
    endMs: 900,
    timestampMs: 440,
    confidence: null,
  },
  {
    text: ' TikTok',
    startMs: 900,
    endMs: 1260,
    timestampMs: 1080,
    confidence: null,
  },
  {
    text: ' template,',
    startMs: 1260,
    endMs: 1950,
    timestampMs: 1600,
    confidence: null,
  },
];

export const TikTokExample = () => {
	const playerRef = useRef<PlayerRef | null>(null);

	const {pages} = createTikTokStyleCaptions({
  captions,
  combineTokensWithinMilliseconds: 1200,
});


    return (
        <Player
			overflowVisible
		 durationInFrames={1000}
		fps={30}
		ref={playerRef}
		component={CaptionedVideo}
		compositionWidth={1920}
		compositionHeight={1080}
		style={{
			width: 420,
			height: "100%",
		}}
		inputProps={{
			videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
			// CreateTikTokStyleCaptionsOutput[]
			pages: pages,
			sections: [{startFrom: 0, endAt: 1000},{startFrom: 1000, endAt: 2000}],
		}}
		controls
		loop
	/>
    )
}
