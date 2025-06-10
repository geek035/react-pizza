DOCKER_COMPOSE_DEV = docker compose -f ./docker/docker-compose.dev.yml
DOCKER_COMPOSE_PROD = docker compose -f ./docker/docker-compose.prod.yml

DOCKER_DEV_NAME = frontend-advancded-dev
DOCKER_PROD_NAME = frontend-advancded-prods


## DEVELOPMENT

build-dev:
	$(DOCKER_COMPOSE_DEV) build

up-dev:
	$(DOCKER_COMPOSE_DEV) -p ${DOCKER_DEV_NAME} up -d
	
up-dev-watch:
	$(DOCKER_COMPOSE_DEV) -p ${DOCKER_DEV_NAME} up --watch

log-dev:
	$(DOCKER_COMPOSE_DEV) -p ${DOCKER_DEV_NAME} logs -f

down-dev:
	$(DOCKER_COMPOSE_DEV) -p ${DOCKER_DEV_NAME} down

## PRODUCTION

build-prod:
	$(DOCKER_COMPOSE_PROD) build

up-prod: 
	$(DOCKER_COMPOSE_PROD) -p ${DOCKER_PROD_NAME} up -d

logs-prod:
	$(DOCKER_COMPOSE_PROD) -p ${DOCKER_PROD_NAME} logs -f

down-prod:
	$(DOCKER_COMPOSE_PROD) -p ${DOCKER_PROD_NAME} down

## GENERAL

clean:
	$(DOCKER_COMPOSE_DEV) -p ${DOCKER_DEV_NAME} down -v --rmi all
	$(DOCKER_COMPOSE_PROD) -p ${DOCKER_PROD_NAME} down -v --rmi all
	docker system prune -f