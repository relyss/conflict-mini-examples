export class ApiClient {
  protected baseUrl: string;
}

app.use('/api/v1', apiRouter);

const DEFAULT_TIMEOUT = 10000;

type Status = 'pending' | 'in-progress' | 'completed' | 'failed';

function greet(person: string) {
  return `Hello ${person}`;
}
