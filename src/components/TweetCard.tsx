import { EmbeddedTweet } from "react-tweet";
import type { Tweet } from "@/lib/content";
import { tweetId } from "@/lib/content";
import { fetchTweet } from "@/lib/render";

function Fallback({ tweet }: { tweet: Tweet }): React.JSX.Element {
  const Wrapper = tweet.url ? "a" : "div";
  return (
    <Wrapper
      {...(tweet.url ? { href: tweet.url } : {})}
      className="block rounded border border-line p-4 transition-colors hover:bg-paper-2"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm">
          <span className="font-semibold">Utsav Rai</span>{" "}
          <span className="font-mono text-xs text-muted">@utsxvrai</span>
        </span>
        <span className="font-mono text-[11px] text-muted" aria-hidden>
          𝕏
        </span>
      </div>
      <p className="whitespace-pre-line leading-7">{tweet.text}</p>
    </Wrapper>
  );
}

export async function TweetCard({ tweet }: { tweet: Tweet }): Promise<React.JSX.Element> {
  const id = tweet.url ? tweetId(tweet.url) : undefined;
  const data = id ? await fetchTweet(id) : null;

  return <div className="tweet-wrap">{data ? <EmbeddedTweet tweet={data} /> : <Fallback tweet={tweet} />}</div>;
}
