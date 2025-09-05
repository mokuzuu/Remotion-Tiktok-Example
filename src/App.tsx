import React from "react";
import { TikTokExample } from "./tiktok-example";

export const App: React.FC = () => {
	return (
		<div
			style={{
				display: "flex",
				height: "100vh",
				backgroundColor: "#1a1a1a",
				fontFamily: "Arial, sans-serif",
			}}
		>
			<TikTokExample />
		</div>
	);
};
