package posts

import "fmt"

type PostStatus string

const (
	Published PostStatus = "published"
	Draft     PostStatus = "draft"
	Thrash    PostStatus = "thrash"
)

type Post struct {
	ID       int    `json:"id"`
	Title    string `json:"title"`
	Content  string `json:"content"`
	Category string `json:"category"`

	Status      PostStatus `json:"status"`
	CreatedDate string     `json:"created_date"`
	UpdatedDate string     `json:"updated_date"`
}

type PostDto struct {
	Title    string `json:"title"`
	Content  string `json:"content"`
	Category string `json:"category"`
	Status   string `json:"status"`
}

func (p *Post) SetStatus(status string) error {
	switch status {
	case string(Published):
		p.Status = Published
	case string(Draft):
		p.Status = Draft
	case string(Thrash):
		p.Status = Thrash
	default:
		return fmt.Errorf("invalid status: %s", status)
	}
	return nil
}

func (p *PostDto) Validate() error {
	// Title must have at least 20 characters
	if len(p.Title) < 20 {
		return fmt.Errorf("title must have at least 20 characters")
	}
	if len(p.Content) < 200 {
		return fmt.Errorf("content must have at least 200 characters")
	}
	if len(p.Category) < 3 {
		return fmt.Errorf("category must have at least 3 characters")
	}
	if p.Status != string(Published) && p.Status != string(Draft) && p.Status != string(Thrash) {
		return fmt.Errorf("invalid status: %s", p.Status)
	}
	return nil
}
