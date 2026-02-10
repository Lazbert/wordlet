<?php
class Database {
    private $host = 'db';
    private $db_name;
    private $username = 'root';
    private $password;
    public $conn;

    public function __construct() {
        $this->db_name = getenv('DB_NAME');
        $this->password = getenv('DB_ROOT_PASSWORD');
    }

    public function connect() {
        $this->conn = null;
        try {
            $dsn = "mysql:host=" . $this->host . ";dbname=" . $this->db_name;
            $this->conn = new PDO($dsn, $this->username, $this->password);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch(PDOException $e) {
            echo "Connection Error: " . $e->getMessage();
        }
        return $this->conn;
    }
}
?>