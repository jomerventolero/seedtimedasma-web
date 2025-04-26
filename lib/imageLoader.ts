export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  // Add your auth token or any required headers
  const headers = {
    'Authorization': 'Bearer zP1BX-FC4XVZZuMmW9REskua1Mr6vWGy',
    // Add any other required headers
  };

  // Convert the URL to include authentication
  const url = new URL(src);
  
  // Add any required query parameters
  if (quality) {
    url.searchParams.set('q', quality.toString());
  }
  url.searchParams.set('w', width.toString());

  // Return the full URL with any necessary modifications
  return url.toString();
}