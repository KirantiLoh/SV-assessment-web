package posts

import (
	"database/sql"
	"time"

	"github.com/go-chi/chi/v5"
)

func SetupRoutes(r *chi.Mux, db *sql.DB, maxTimeout time.Duration) {

	repo := NewPostRepository(db)
	service := NewPostService(repo, maxTimeout)
	handler := NewPostHandler(service)

	r.Post("/article", handler.CreatePost)
	r.Get("/article", handler.GetPosts)
	r.Get("/article/{id}", handler.GetPostByID)
	r.Put("/article/{id}", handler.UpdatePost)
	r.Delete("/article/{id}", handler.DeletePost)
}
