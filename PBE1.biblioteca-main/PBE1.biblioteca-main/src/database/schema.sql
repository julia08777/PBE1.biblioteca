CREATE TABLE IF NOT EXISTS usuarios (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL,
  senha VARCHAR(255) NOT NULL,
  cargo VARCHAR(40) NOT NULL DEFAULT 'bibliotecario',
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_email (email)
);

CREATE TABLE IF NOT EXISTS livros (
  id INT NOT NULL AUTO_INCREMENT,
  titulo VARCHAR(180) NOT NULL,
  autor VARCHAR(120) NOT NULL,
  isbn VARCHAR(13) NOT NULL,
  ano_publicacao SMALLINT UNSIGNED NOT NULL,
  quantidade INT UNSIGNED NOT NULL DEFAULT 1,
  capa VARCHAR(255) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_livros_isbn (isbn)
);

CREATE TABLE IF NOT EXISTS leitores (
  id INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(140) NOT NULL,
  cpf CHAR(11) NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  email VARCHAR(150) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_leitores_cpf (cpf),
  UNIQUE KEY uq_leitores_email (email)
);
