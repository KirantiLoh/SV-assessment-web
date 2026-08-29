package main

import (
	"context"
	"log"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	"github.com/KirantiLoh/sv-backend/internal/config"
	"github.com/KirantiLoh/sv-backend/internal/posts"
	"github.com/go-chi/chi/v5"
	"github.com/go-chi/cors"
	"github.com/joho/godotenv"
)

func main() {
	err := godotenv.Load()
	if err != nil {
		log.Fatal("Error loading .env file")
	}

	envConfig := config.LoadEnvConfig()

	router := chi.NewRouter()

	db, err := config.InitDB(envConfig)
	if err != nil {
		log.Fatal("Error initializing database")
	}
	maxTimeout := 5 * time.Second

	router.Use(cors.Handler(cors.Options{
		// Allow specific origins (Avoid "*" wildcards in production for security)
		AllowedOrigins: []string{"http://frontend:5173", "http://localhost:5173", "http://localhost:3000", "http://frontend:3000"},
		// Allowed HTTP methods
		AllowedMethods: []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		// Headers allowed in the request
		AllowedHeaders: []string{"Accept", "Authorization", "Content-Type", "X-CSRF-Token"},
		// Allow cookies, authorization headers, or TLS client certificates
		AllowCredentials: true,
		// How long the browser should cache preflight options requests (in seconds)
		MaxAge: 300,
	}))

	posts.SetupRoutes(router, db, maxTimeout)

	srv := &http.Server{
		Addr:    ":" + envConfig.Port,
		Handler: router,
	}

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	go func() {
		log.Printf("Server is running on port %s", envConfig.Port)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Server startup failed: %v", err)
		}
	}()

	<-ctx.Done()
	log.Println("Shutdown signal received, initiating graceful termination...")

	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	if err := srv.Shutdown(shutdownCtx); err != nil {
		log.Fatalf("Server forced to shutdown violently: %v", err)
	}

	log.Println("Server shutdown.")

}
