

.PHONY: format-schema generate-schema migrate-dev

# Format the Prisma schema files
format-schema:
	npx prisma format

# Generate prisma schema
generate-schema:
	npx prisma generate

# Migrate the database
migrate-dev:
	npx prisma migrate dev --name $(NAME)