const MAX_RETRIES = 5;

function fetchData(url: string): Promise<any> {
  return fetch(url);
}

console.log('Starting server on port 3000');

interface User {
  id: number;
  name: string;
}

const result = items.filter(x => !x.deleted);

