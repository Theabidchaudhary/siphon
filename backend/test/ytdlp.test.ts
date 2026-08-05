import { describe, expect, it } from 'vitest';
import { detectPlatform } from '../src/lib/platform.js';
import { platformArgs } from '../src/lib/ytdlp.js';

describe('platformArgs', () => {
  it('applies X/Twitter-specific args regardless of which X domain the link uses', () => {
    // t.co is X's own link-shortener — a very common form for shared links —
    // and resolves to the 'twitter' platform via platform.ts's host rules
    // even though the hostname text itself is neither twitter.com nor x.com.
    const detected = detectPlatform('https://t.co/abc123');
    expect(detected?.platform).toBe('twitter');

    const args = platformArgs(detected!.platform);
    expect(args).toContain('twitter:api=syndication');
    expect(args).toContain('Referer:https://x.com/');
  });

  it('gives youtube.com and youtu.be the same YouTube extractor args', () => {
    const watch = detectPlatform('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    const short = detectPlatform('https://youtu.be/dQw4w9WgXcQ');
    expect(platformArgs(watch!.platform)).toEqual(platformArgs(short!.platform));
    expect(platformArgs(watch!.platform).join(' ')).toContain('player_client=tv,web');
  });
});
