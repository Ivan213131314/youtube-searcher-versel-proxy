export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  // Check if query parameter 'q' exists and is not empty
  const { q } = req.query;
  if (!q || q.trim() === '') {
    res.status(400).json({ error: 'Query parameter "q" is required and cannot be empty' });
    return;
  }

  try {
    // Make request to Filmot API
    const response = await fetch(`https://filmot.com/api/v1/search?q=${encodeURIComponent(q)}`);
    
    if (!response.ok) {
      throw new Error(`Filmot API responded with status: ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching from Filmot API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
} 