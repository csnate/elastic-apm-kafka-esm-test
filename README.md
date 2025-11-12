# Elastic APM Test

Tests for elastic-apm, node, and kafka. This will start up a Node service that runs a simple Express server and a Kafka consumer.

## Pre-reqs

Docker and Node/NPM

Then run

`$ npm i`

## Running and testing CommonJS

No changes are required

`$ npm start`

Check the logs of the service container. In a separate terminal run the following command:

`$ docker logs -f -n 50 elastic-apm-test-service-1`

1. Issue a CURL request to the `/health` route (`curl -G http://localhost:3000/health`) and confirm you see a log to "Health route called"
as well as the debug logs in Elastic APM about the request being intercepted and the transaction being created.
2. Issue a Kafka message by running `npm run topic` and confirm you see a log for the topic as well as the Elastic APM transaction log for 
"Kafka RECEIVE from test-topic"

Stop all services by running 

`$ docker compose down`

## Running and testing ESM

Change `package.json`, line 6 with the following:

```
"type": "module"
```

Then

`$ npm start`

Check the logs of the service container. In a separate terminal run the following command:

`$ docker logs -f -n 50 elastic-apm-test-service-1`

1. Issue a CURL request to the `/health` route (`curl -G http://localhost:3000/health`) and confirm you see a log to "Health route called"
as well as the debug logs in Elastic APM about the request being intercepted and the transaction being created.
2. Issue a Kafka message by running `npm run topic` and confirm you see a log for the topic - but you won't see any logs for the Kafka transaction