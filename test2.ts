export class ApiClient {
  private baseUrl: string;
}

app.use('/api', apiRouter);

const timeout = 5000;

type Status = 'pending' | 'completed';

function greet(name: string) {
  return `Hello ${name}`;
}
