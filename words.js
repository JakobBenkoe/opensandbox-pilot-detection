export function words(title) {
  const trimmedTitle = title.trim();
  return trimmedTitle === '' ? [] : trimmedTitle.split(/\s+/);
}
