# <Project name>

**<One-line description>**

> **Status:** <What is implemented and deployed today? Clearly mark proposed infrastructure.>

## Project overview

<Describe the problem, users, and main outcome in 2-4 sentences.>

## Features

- <Implemented feature>
- <Implemented feature>
- <Planned feature, labeled as planned>

## Tech stack

| Area | Technology |
| --- | --- |
| <Application> | <Language/framework/version> |
| <Data store> | <Database/warehouse> |
| <Infrastructure> | <AWS services; mark proposed vs deployed> |

## System architecture

<Explain the current architecture and its boundaries. Avoid describing planned services
as if they are deployed.>

### AWS architecture

![<Project> AWS architecture](images/aws-architecture.svg)

See [AWS architecture and operations](aws-architecture.md) for the service inventory,
data flows, assumptions, and deployment workflow.

### Architecture workflow

1. <User or event entry point>
2. <Authentication and request routing>
3. <Compute and application services>
4. <Storage, processing, and data flow>
5. <Observability and failure handling>

## Project directory

```text
.
├── docs/
├── src/
├── tests/
├── <configuration files>
└── README.md
```

## Prerequisites

- <Runtime and supported version>
- <Package manager>
- <External service or database, if needed>

## Installation and setup

```bash
git clone <repository-url>
cd <project-directory>
<install-command>
<local-run-command>
```

## Environment variables

Copy `.env.example` to the project’s local environment file, if required. Never commit
real credentials or expose server-side secrets in a browser bundle.

| Variable | Required | Description |
| --- | --- | --- |
| `<VARIABLE>` | Yes/No | <Purpose; where to obtain it> |

## API and data documentation

<Link the API reference, schemas, SQL models, or state clearly that no API is currently
implemented.>

| Interface/model | Purpose | Reference |
| --- | --- | --- |
| <Name> | <Description> | <Link> |

## Deployment

### <Environment>

<Prerequisites and release steps. Include rollback and validation behavior.>

```bash
<build-command>
<deploy-command>
```

## Security considerations

- <Secret management and rotation>
- <Authentication, authorization, and least privilege>
- <Encryption, networking, and logging safeguards>

## Contributing

1. Create a focused branch.
2. Make and test the change.
3. Update documentation for behavior or operational changes.
4. Open a pull request with a concise summary and validation results.

## License

<License and link, or “Not yet specified.”>
