<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Access-Control-Allow-Headers, Content-Type, Access-Control-Allow-Methods, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once '../config/Database.php';
include_once '../models/WordEntry.php';

$database = new Database();
$db = $database->connect();
$wordEntry = new WordEntry($db);

$data = json_decode(file_get_contents("php://input"), true);

if(!isset($data['term']) || !isset($data['definition'])) {
    http_response_code(400);
    echo json_encode(["message" => "Missing required fields"]);
    exit();
}

$result = $wordEntry->create($data);

if(isset($result['error'])) {
    http_response_code(500);
    echo json_encode($result);
} else {
    http_response_code(201);
    echo json_encode($result);
}
?>
