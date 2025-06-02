export class ApiClient {
  private readonly baseUrl: string;
}

app.use('/v1', apiRouter);

const timeout = 3000;

type Status = 'new' | 'in-progress' | 'done';

function greet(user: string) {
  return `Hi ${user}`;
}
