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

$response = ['success' => false, 'data' => null, 'message' => ''];

try {
    $conn = getConnection();

    // Ambil parameter: user_id atau module_id (opsional)
    $user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : 0;
    $module_id = isset($_GET['module_id']) ? $_GET['module_id'] : '';

    // Buat query dinamis
    $sql = "SELECT p.*, u.name as student_name, u.email 
            FROM progress p 
            JOIN users u ON p.user_id = u.id 
            WHERE 1=1";

    $params = [];
    $types = '';

    if ($user_id > 0) {
        $sql .= " AND p.user_id = ?";
        $params[] = $user_id;
        $types .= 'i';
    }

    if ($module_id !== '') {
        $sql .= " AND p.module_id = ?";
        $params[] = $module_id;
        $types .= 's';
    }

    $sql .= " ORDER BY p.complete_at DESC";

    $stmt = $conn->prepare($sql);
    
    if (!empty($params)) {
        $stmt->bind_param($types, ...$params);
    }

    $stmt->execute();
    $result = $stmt->get_result();

    $progressData = [];
    while ($row = $result->fetch_assoc()) {
        $progressData[] = [
            'id' => $row['id'],
            'user_id' => $row['user_id'],
            'student_name' => $row['student_name'],
            'email' => $row['email'],
            'module_id' => $row['module_id'],
            'sub_module_id' => $row['sub_module_id'],
            'quiz_score' => floatval($row['quiz_score']),
            'passed' => (bool)$row['passed'],
            'complete_at' => $row['complete_at']
        ];
    }

    $response['success'] = true;
    $response['data'] = $progressData;
    $response['message'] = count($progressData) . ' record(s) found';

    $stmt->close();
    $conn->close();

} catch (Exception $e) {
    $response['message'] = 'Error: ' . $e->getMessage();
    http_response_code(500);
}

echo json_encode($response, JSON_PRETTY_PRINT);
?>