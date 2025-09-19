# Survival Probability Prediction Landing Page

This project is a multi-model survival probability predictor built with Angular. It allows users to predict survival probabilities based on different data types and approaches using 4 specialized AI models.

## Features

- 4 specialized AI models for survival prediction
- Clinical Model (based on clinical data and vital signs)
- Lifestyle Model (focused on lifestyle and behavioral factors)
- Genetic Model (incorporates genetic and hereditary factors)
- Population Model (based on population statistics and demographics)
- Interactive data input forms
- Visual survival probability charts
- Responsive design for all devices

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Containerization

This project includes Docker support for both development and production environments.

### Prerequisites

- Docker installed on your machine (See [DOCKER.md](DOCKER.md) for installation instructions)
- Docker Compose (optional, but recommended)

### Development with Docker

To run the application in a development container:

```bash
npm run docker:dev
```

Or using Docker Compose directly:

```bash
docker-compose up app-dev
```

The application will be available at `http://localhost:4200/` with hot-reloading enabled.

### Production with Docker

To build and run the application in a production container:

```bash
npm run docker:prod
```

Or using Docker Compose directly:

```bash
docker-compose up app-prod
```

The application will be available at `http://localhost:80/`.

### Building Docker Images

To build the Docker images separately:

```bash
# Build development image
docker build -f Dockerfile.dev -t survival-predictor:dev .

# Build production image
docker build -t survival-predictor:prod .
```

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.