<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Database configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'lms_db');

// Create connection
function getConnection() {
    try {
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        
        if ($conn->connect_error) {
            throw new Exception("Connection failed: " . $conn->connect_error);
        }
        
        // Set charset to UTF-8
        $conn->set_charset("utf8mb4");
        
        return $conn;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Database connection error',
            'error' => $e->getMessage()
        ]);
        exit();
    }
}

// Helper function for API response
function jsonResponse($success, $message = '', $data = null, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data' => $data
    ]);
    exit();
}

// Verify if user is logged in
function verifyAuth() {
    if (!isset($_SERVER['HTTP_AUTHORIZATION'])) {
        jsonResponse(false, 'Authentication required', null, 401);
    }
    
    $token = str_replace('Bearer ', '', $_SERVER['HTTP_AUTHORIZATION']);
    
    if (empty($token)) {
        jsonResponse(false, 'Invalid token', null, 401);
    }
    
    // Decode token (we'll implement JWT later)
    $data = json_decode(base64_decode($token), true);
    
    if (!$data || !isset($data['user_id'])) {
        jsonResponse(false, 'Invalid token', null, 401);
    }
    
    return $data['user_id'];
}
?>