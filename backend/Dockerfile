# ==========================================
# STAGE 1: Build the Go binary
# ==========================================
FROM golang:1.26-alpine AS builder

# Install git if your private modules require it
RUN apk add --no-cache git

# Set the working directory inside the container
WORKDIR /app

# Copy dependency manifests first to leverage Docker caching
COPY go.mod go.sum ./
RUN go mod download

# Copy the application source code
COPY . .

# Build the statically linked binary
# 1. Change '.' to './cmd/posts' (or wherever your main.go is located)
# 2. Change '-o cmd/posts/main' to '-o main' to match the COPY path in Stage 2
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o main ./cmd/posts

# ==========================================
# STAGE 2: Create the minimal runtime image
# ==========================================
FROM alpine:3.21 AS runner

# Add CA certificates for secure HTTPS external network calls
RUN apk add --no-cache ca-certificates

# Create a non-root user for security compliance
RUN adduser -D -u 10001 appuser

WORKDIR /app

# Copy the compiled binary from the builder stage
COPY --from=builder /app/main .
COPY --from=builder /app/.env .

# Use the non-root user to execute the app
USER appuser

# Document the port your service listens on
EXPOSE 8080

# Run the binary
ENTRYPOINT ["./main"]