

.PHONY: format generate migrate-dev pretty

pretty:
	npx prettier --write .

# PRISMA

# Format the Prisma schema files
format-prisma:
	npx prisma format
# Generate prisma schema
generate:
	npx prisma generate
# Migrate the database
migrate-dev:
	npx prisma migrate dev --name $(NAME)

validate:
	npx prisma validate

