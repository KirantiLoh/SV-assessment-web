package config

import (
	"database/sql"
	"fmt"

	_ "github.com/go-sql-driver/mysql"
)

func InitDB(config *EnvConfig) (*sql.DB, error) {
	db, err := sql.Open("mysql", fmt.Sprintf("%s:%s@tcp(%s:3306)/%s", config.MySQLUser, config.MySQLPassword, config.MySQLHost, config.MySQLDatabase))
	if err != nil {
		return nil, err
	}
	return db, nil
}
