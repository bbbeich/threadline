/**
 * Truncates a string to a specified maximum length, appending an ellipsis if truncated.
 */
export function truncateText(text: string, maxLength: number): string {
  if (maxLength < 0) {
    throw new Error("maxLength must be non-negative");
  }
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + "...";
}

/**
 * Formats a number as a human-readable string with K/M/B suffixes.
 * For example: 1500 -> "1.5K", 2300000 -> "2.3M"
 */
export function formatCount(count: number): string {
  if (count < 0) {
    return "-" + formatCount(-count);
  }
  if (count < 1_000) {
    return count.toString();
  }
  if (count < 1_000_000) {
    return (count / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  if (count < 1_000_000_000) {
    return (count / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  return (count / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
}

/**
 * Returns a relative time string (e.g., "2 minutes ago", "3 hours ago").
 */
export function timeAgo(date: Date, now: Date = new Date()): string {
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 0) {
    return "in the future";
  }
  if (seconds < 60) {
    return "just now";
  }

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }

  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}
