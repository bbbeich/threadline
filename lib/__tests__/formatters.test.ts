import { truncateText, formatCount, timeAgo } from "../formatters";

describe("truncateText", () => {
  it("returns the original string when shorter than maxLength", () => {
    expect(truncateText("hello", 10)).toBe("hello");
  });

  it("returns the original string when exactly maxLength", () => {
    expect(truncateText("hello", 5)).toBe("hello");
  });

  it("truncates and appends ellipsis when longer than maxLength", () => {
    expect(truncateText("hello world", 5)).toBe("hello...");
  });

  it("handles empty string", () => {
    expect(truncateText("", 5)).toBe("");
  });

  it("handles maxLength of 0", () => {
    expect(truncateText("hello", 0)).toBe("...");
  });

  it("throws on negative maxLength", () => {
    expect(() => truncateText("hello", -1)).toThrow(
      "maxLength must be non-negative"
    );
  });
});

describe("formatCount", () => {
  it("returns the number as-is below 1,000", () => {
    expect(formatCount(0)).toBe("0");
    expect(formatCount(999)).toBe("999");
  });

  it("formats thousands with K suffix", () => {
    expect(formatCount(1_000)).toBe("1K");
    expect(formatCount(1_500)).toBe("1.5K");
    expect(formatCount(999_999)).toBe("1000K");
  });

  it("formats millions with M suffix", () => {
    expect(formatCount(1_000_000)).toBe("1M");
    expect(formatCount(2_300_000)).toBe("2.3M");
  });

  it("formats billions with B suffix", () => {
    expect(formatCount(1_000_000_000)).toBe("1B");
    expect(formatCount(7_800_000_000)).toBe("7.8B");
  });

  it("handles negative numbers", () => {
    expect(formatCount(-1_500)).toBe("-1.5K");
  });
});

describe("timeAgo", () => {
  const now = new Date("2025-01-15T12:00:00Z");

  it('returns "just now" for times less than a minute ago', () => {
    const date = new Date("2025-01-15T11:59:30Z");
    expect(timeAgo(date, now)).toBe("just now");
  });

  it("returns minutes ago", () => {
    const date = new Date("2025-01-15T11:55:00Z");
    expect(timeAgo(date, now)).toBe("5 minutes ago");
  });

  it("uses singular form for 1 minute", () => {
    const date = new Date("2025-01-15T11:59:00Z");
    expect(timeAgo(date, now)).toBe("1 minute ago");
  });

  it("returns hours ago", () => {
    const date = new Date("2025-01-15T09:00:00Z");
    expect(timeAgo(date, now)).toBe("3 hours ago");
  });

  it("uses singular form for 1 hour", () => {
    const date = new Date("2025-01-15T11:00:00Z");
    expect(timeAgo(date, now)).toBe("1 hour ago");
  });

  it("returns days ago", () => {
    const date = new Date("2025-01-13T12:00:00Z");
    expect(timeAgo(date, now)).toBe("2 days ago");
  });

  it('returns "in the future" for future dates', () => {
    const date = new Date("2025-01-16T12:00:00Z");
    expect(timeAgo(date, now)).toBe("in the future");
  });
});
