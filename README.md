# alert-router

A small sample service for the course "Agentic DevOps: Running AI Coding Agents in CI/CD
with GitHub Actions". It receives monitoring alerts over HTTP and routes each one to the
channel for its severity: critical alerts page the on-call engineer, warnings go to the ops
chat, and everything else goes to the daily digest.

It holds sample code only. There is no private code and there are no secrets in it.

## Run it

```sh
npm start
```

## Test it

```sh
npm test
```
