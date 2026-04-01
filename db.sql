DROP TABLE IF EXISTS students CASCADE;

CREATE TABLE students (
    student_id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert data sample
INSERT INTO students (name, email, phone, password_hash) VALUES
('Novinda Berliani', 'novinda@gmail.com', '081255557690', 'password1'),
('Amelia Siregar', 'amelia@gmail.com', '081234567891', 'password2'),
('Junda Firman', 'junda@gmail.com', '081234567892', 'password3'),
('Tunjung Syahputra', 'tunjung@gmail.com', '081234567893', 'password4'),
('Citra Lestari', 'citra@gmail.com', '081234567894', 'password5');