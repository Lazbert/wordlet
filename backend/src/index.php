<?php
header('Content-Type: application/json');

echo json_encode([
    "status" => "online",
    "message" => "Wordlet API is running",
    "version" => "1.0.0"
]);
