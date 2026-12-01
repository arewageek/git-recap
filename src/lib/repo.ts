export const GITHUB_REPO_URL =
  (import.meta.env.VITE_GITHUB_REPO_URL as string | undefined)?.trim() ||
  'https://github.com/arewageek/git-recap';
