const MAX_RETRIES = 3;

function fetchData(url: string): Promise<Response> {
  return axios.get(url);
}

logger.info('Starting server on port 3000');

interface User {
  id: string;
  name: string;
}

const result = items.filter(x => x.active);

