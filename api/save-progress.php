<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

// Cek method
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$response = ['success' => false, 'data' => null, 'message' => ''];

try {
    // Parse JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        throw new Exception('Invalid JSON input');
    }

    // Validasi field wajib
    $required = ['user_id', 'module_id', 'sub_module_id', 'quiz_score', 'passed'];
    foreach ($required as $field) {
        if (!isset($input[$field])) {
            throw new Exception("Missing required field: {$field}");
        }
    }

    $user_id = intval($input['user_id']);
    $module_id = $input['module_id'];
    $sub_module_id = $input['sub_module_id'];
    $quiz_score = floatval($input['quiz_score']);
    $passed = $input['passed'] ? 1 : 0;

    // Validasi nilai
    if ($user_id <= 0) {
        throw new Exception('Invalid user_id');
    }
    if ($quiz_score < 0 || $quiz_score > 100) {
        throw new Exception('Quiz score must be between 0 and 100');
    }

    $conn = getConnection();

    // Cek apakah progress record sudah ada
    $checkSql = "SELECT id FROM progress 
                 WHERE user_id = ? AND module_id = ? AND sub_module_id = ?";
    $checkStmt = $conn->prepare($checkSql);
    $checkStmt->bind_param('iss', $user_id, $module_id, $sub_module_id);
    $checkStmt->execute();
    $checkResult = $checkStmt->get_result();
    $existingRecord = $checkResult->fetch_assoc();
    $checkStmt->close();

    $complete_at = date('Y-m-d H:i:s');

    if ($existingRecord) {
        // Update existing record
        $updateSql = "UPDATE progress 
                      SET quiz_score = ?, passed = ?, complete_at = ? 
                      WHERE id = ?";
        $updateStmt = $conn->prepare($updateSql);
        $progressId = $existingRecord['id'];
        $updateStmt->bind_param('disi', $quiz_score, $passed, $complete_at, $progressId);
        
        if (!$updateStmt->execute()) {
            throw new Exception('Failed to update progress: ' . $updateStmt->error);
        }
        
        $response['message'] = 'Progress updated successfully';
        $updateStmt->close();
    } else {
        // Insert new record
        $insertSql = "INSERT INTO progress (user_id, module_id, sub_module_id, quiz_score, passed, complete_at) 
                      VALUES (?, ?, ?, ?, ?, ?)";
        $insertStmt = $conn->prepare($insertSql);
        $insertStmt->bind_param('issidis', $user_id, $module_id, $sub_module_id, $quiz_score, $passed, $complete_at);
        
        if (!$insertStmt->execute()) {
            throw new Exception('Failed to save progress: ' . $insertStmt->error);
        }
        
        $response['data'] = ['id' => $conn->insert_id];
        $response['message'] = 'Progress saved successfully';
        $insertStmt->close();
    }

    $response['success'] = true;
    $conn->close();

} catch (Exception $e) {
    $response['message'] = 'Error: ' . $e->getMessage();
    http_response_code(400);
}

echo json_encode($response, JSON_PRETTY_PRINT);
?>