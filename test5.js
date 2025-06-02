const apiKey = process.env.API_KEY;

users.sort((a, b) => {
  if (a.name < b.name) return -1;
  if (a.name > b.name) return 1;
  return 0;
});

res.status(400).send('Invalid request');

const [count, setCount] = useReducer(countReducer, 0);

const maxSize = process.env.MAX_UPLOAD_SIZE || 10 * 1024 * 1024;
