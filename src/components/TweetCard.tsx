import { EmbeddedTweet } from "react-tweet";
import type { Tweet } from "@/lib/content";
import { tweetId } from "@/lib/content";
import { fetchTweet } from "@/lib/render";

function Fallback({ tweet }: { tweet: Tweet }): React.JSX.Element {
  return (
    <div className="rounded-xl border border-line bg-panel p-5">
      <div className="mb-3 flex items-center gap-2 text-sm">
        <span className="flex size-9 items-center justify-center rounded-full bg-rust/20 text-lg">🦀</span>
        <div className="leading-tight">
          <p className="font-bold">Utsav Rai</p>
          <p className="text-muted">@utsxvrai</p>
        </div>
        <span className="ml-auto font-mono text-lg text-muted" aria-hidden>
          𝕏
        </span>
      </div>
      <p className="whitespace-pre-line text-[15px] leading-relaxed">{tweet.text}</p>
      {tweet.url && (
        <a href={tweet.url} className="mt-3 inline-block font-mono text-xs text-ember hover:underline">
          view on x →
        </a>
      )}
    </div>
  );
}

export async function TweetCard({ tweet }: { tweet: Tweet }): Promise<React.JSX.Element> {
  const id = tweet.url ? tweetId(tweet.url) : undefined;
  const data = id ? await fetchTweet(id) : null;

  return (
    <div className="tweet-wrap">
      <p className="mb-2 font-mono text-xs text-muted">
        <span className="text-rust">#</span> {tweet.label}
      </p>
      {data ? <EmbeddedTweet tweet={data} /> : <Fallback tweet={tweet} />}
    </div>
  );
}
