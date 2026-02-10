<?php
require_once __DIR__ . '/../vendor/autoload.php';
use Ramsey\Uuid\Uuid;

class WordEntry {
    private $conn;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function create($data) {
        try {
            $this->conn->beginTransaction();

            // 1. HANDLE SOURCE (Check existing URL or Create New)
            $source_id = null;
            if (!empty($data['video_url'])) {
                $query = "SELECT id FROM sources WHERE url = :url LIMIT 1";
                $stmt = $this->conn->prepare($query);
                $stmt->bindParam(':url', $data['video_url']);
                $stmt->execute();
                
                if ($stmt->rowCount() > 0) {
                    $row = $stmt->fetch(PDO::FETCH_ASSOC);
                    $source_id = $row['id'];
                } else {
                    $source_id = Uuid::uuid4()->toString();
                    $query = "INSERT INTO sources (id, title, url, type) VALUES (:id, :title, :url, 'youtube')";
                    $stmt = $this->conn->prepare($query);
                    $stmt->bindParam(':id', $source_id);
                    $stmt->bindParam(':title', $data['video_title']);
                    $stmt->bindParam(':url', $data['video_url']);
                    $stmt->execute();
                }
            }

            // 2. HANDLE WORD (Check existing Term or Create New)
            $word_id = null;
            $clean_term = strtolower(trim($data['term']));

            $query = "SELECT id FROM words WHERE term = :term LIMIT 1";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(':term', $clean_term);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                $row = $stmt->fetch(PDO::FETCH_ASSOC);
                $word_id = $row['id'];
            } else {
                $word_id = Uuid::uuid4()->toString();
                $query = "INSERT INTO words (id, term) VALUES (:id, :term)";
                $stmt = $this->conn->prepare($query);
                $stmt->bindParam(':id', $word_id);
                $stmt->bindParam(':term', $clean_term);
                $stmt->execute();
            }

            // 3. HANDLE OCCURRENCE (Link them together)
            $occurrence_id = Uuid::uuid4()->toString();
            $query = "INSERT INTO word_occurrences 
                      (id, word_id, source_id, definition, context_sentence, tone, grammar_note) 
                      VALUES (:id, :word_id, :source_id, :def, :ctx, :tone, :gram)";
            
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(':id', $occurrence_id);
            $stmt->bindParam(':word_id', $word_id);
            $stmt->bindParam(':source_id', $source_id);
            $stmt->bindParam(':def', $data['definition']);
            $stmt->bindParam(':ctx', $data['context_sentence']);
            
            $tone = $data['tone'] ?? 'neutral'; 
            $gram = $data['grammar_note'] ?? '';
            $stmt->bindParam(':tone', $tone);
            $stmt->bindParam(':gram', $gram);
            
            $stmt->execute();

            $this->conn->commit();
            return ["message" => "Word Saved", "id" => $occurrence_id];

        } catch (Exception $e) {
            $this->conn->rollBack();
            return ["error" => $e->getMessage()];
        }
    }
}
?>
