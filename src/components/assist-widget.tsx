import Script from "next/script";

/** VietBuilds Assist chat widget. The assistant only loads on domains allowed in its dashboard (step 7). */
const ASSISTANT_ID = "ast_og9j1TSsTNNpO8v0";

export function AssistWidget() {
  return <Script src="https://assist.vietnguyendau.com/widget.js" data-assistant={ASSISTANT_ID} strategy="afterInteractive" />;
}
