import type { TikTokPage } from "@remotion/captions";

export type Section = {
      startFrom: number;
      endAt: number;
};

export type VideoInputProps = {
      videoUrl: string;
      pages: TikTokPage[];
      sections: Section[];
};
