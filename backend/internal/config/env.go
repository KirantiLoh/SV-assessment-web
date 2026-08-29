package config

import "os"

type EnvConfig struct {
	Port          string `env:"PORT" envDefault:"8080"`
	MySQLDatabase string `env:"MYSQL_DATABASE" envDefault:"my_database"`
	MySQLUser     string `env:"MYSQL_USER" envDefault:"app_user"`
	MySQLPassword string `env:"MYSQL_PASSWORD" envDefault:"secure_user_password"`
	MySQLHost     string `env:"MYSQL_HOST" envDefault:"localhost"`
}

func LoadEnvConfig() *EnvConfig {
	return &EnvConfig{
		Port:          os.Getenv("PORT"),
		MySQLDatabase: os.Getenv("MYSQL_DATABASE"),
		MySQLUser:     os.Getenv("MYSQL_USER"),
		MySQLPassword: os.Getenv("MYSQL_PASSWORD"),
		MySQLHost:     os.Getenv("MYSQL_HOST"),
	}
}
