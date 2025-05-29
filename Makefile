DOCKER_COMPOSE_DEV = docker compose -f ./conf/docker-compose.dev.yml
DOCKER_COMPOSE_PROD = docker compose -f ./conf/docker-compose.prod.yml

## DEVELOPMENT

build-dev:
	$(DOCKER_COMPOSE_DEV) build

up-dev:
	$(DOCKER_COMPOSE_DEV) up -d --watch

up-dev-watch:
	$(DOCKER_COMPOSE_DEV) up --watch

log-dev:
	$(DOCKER_COMPOSE_DEV) logs -f

down-dev:
	$(DOCKER_COMPOSE_DEV) down

## PRODUCTION

build-prod:
	$(DOCKER_COMPOSE_PROD) build

up-prod: 
	$(DOCKER_COMPOSE_PROD) up -d

logs-prod:
	$(DOCKER_COMPOSE_PROD) logs -f

down-prod:
	$(DOCKER_COMPOSE_PROD) down

## GENERAL

clean:
	$(DOCKER_COMPOSE_DEV) down -v --rmi all
	$(DOCKER_COMPOSE_PROD) down -v --rmi all
	docker system prune -f