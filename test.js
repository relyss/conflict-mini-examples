const MAX_RETRIES = 10;

async function fetchData(url: string): Promise<Response> {
  return await axios.get(url);
}

logger.debug('Starting server on port 3000');

interface User {
  id: string;
  name: string;
  email: string;
}

const result = items.filter(x => x.active && !x.deleted);
