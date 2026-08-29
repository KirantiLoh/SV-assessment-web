package posts

import (
	"context"
	"time"
)

type PostService interface {
	CreatePost(post *Post) error
	GetPosts(status string, limit, offset int) ([]Post, error)
	GetPostByID(id int) (*Post, error)
	UpdatePost(post *Post) error
	DeletePost(id int) error
}

type PostServiceImpl struct {
	repo       PostRepository
	maxTimeout time.Duration
}

func NewPostService(repo PostRepository, maxTimeout time.Duration) PostService {
	return &PostServiceImpl{repo: repo, maxTimeout: maxTimeout}
}

func (s *PostServiceImpl) CreatePost(post *Post) error {
	ctx, cancel := context.WithTimeout(context.Background(), s.maxTimeout)
	defer cancel()

	return s.repo.CreatePost(ctx, post)
}

func (s *PostServiceImpl) GetPosts(status string, limit, offset int) ([]Post, error) {
	ctx, cancel := context.WithTimeout(context.Background(), s.maxTimeout)
	defer cancel()
	return s.repo.GetPosts(ctx, status, limit, offset)
}

func (s *PostServiceImpl) GetPostByID(id int) (*Post, error) {
	ctx, cancel := context.WithTimeout(context.Background(), s.maxTimeout)
	defer cancel()
	return s.repo.GetPostByID(ctx, id)
}

func (s *PostServiceImpl) UpdatePost(post *Post) error {
	ctx, cancel := context.WithTimeout(context.Background(), s.maxTimeout)
	defer cancel()

	return s.repo.UpdatePost(ctx, post)
}

func (s *PostServiceImpl) DeletePost(id int) error {
	ctx, cancel := context.WithTimeout(context.Background(), s.maxTimeout)
	defer cancel()
	return s.repo.DeletePost(ctx, id)
}
