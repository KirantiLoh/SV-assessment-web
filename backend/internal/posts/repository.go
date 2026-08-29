package posts

import (
	"context"
	"database/sql"
)

type PostRepository interface {
	CreatePost(ctx context.Context, post *Post) error
	GetPosts(ctx context.Context, status string, limit, offset int) ([]Post, error)
	GetPostByID(ctx context.Context, id int) (*Post, error)
	UpdatePost(ctx context.Context, post *Post) error
	DeletePost(ctx context.Context, id int) error
}

type PostRepositoryImpl struct {
	db *sql.DB
}

func NewPostRepository(db *sql.DB) PostRepository {
	return &PostRepositoryImpl{db: db}
}

func (r *PostRepositoryImpl) CreatePost(ctx context.Context, post *Post) error {
	_, err := r.db.ExecContext(ctx, "INSERT INTO posts (title, content, category, status) VALUES (?, ?, ?, ?)",
		post.Title, post.Content, post.Category, post.Status)
	return err
}

func (r *PostRepositoryImpl) GetPosts(ctx context.Context, status string, limit, offset int) ([]Post, error) {
	query := `SELECT id, title, content, category, status, created_date, updated_date 
	FROM posts WHERE status = ? 
	ORDER BY created_date DESC LIMIT ? OFFSET ?`
	rows, err := r.db.QueryContext(ctx, query, status, limit, offset)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	posts := make([]Post, 0, limit)

	for rows.Next() {
		post := Post{}
		err := rows.Scan(
			&post.ID, &post.Title, &post.Content,
			&post.Category, &post.Status,
			&post.CreatedDate, &post.UpdatedDate,
		)
		if err != nil {
			return nil, err
		}
		posts = append(posts, post)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return posts, nil
}

func (r *PostRepositoryImpl) GetPostByID(ctx context.Context, id int) (*Post, error) {
	row := r.db.QueryRowContext(ctx, "SELECT id, title, content, category, status, created_date, updated_date FROM posts WHERE id = ?", id)
	post := &Post{}
	err := row.Scan(&post.ID, &post.Title, &post.Content, &post.Category, &post.Status, &post.CreatedDate, &post.UpdatedDate)
	if err != nil {
		return nil, err
	}
	return post, nil
}

func (r *PostRepositoryImpl) UpdatePost(ctx context.Context, post *Post) error {
	_, err := r.db.ExecContext(ctx, "UPDATE posts SET title = ?, content = ?, category = ?, status = ? WHERE id = ?",
		post.Title, post.Content, post.Category, post.Status, post.ID)
	return err
}

func (r *PostRepositoryImpl) DeletePost(ctx context.Context, id int) error {
	_, err := r.db.ExecContext(ctx, "DELETE FROM posts WHERE id = ?", id)
	return err
}
