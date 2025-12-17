<?php
// Track.php - Server-side tracking fallback for affiliate funnel
// Increments counters in clicks.json and returns updated counts

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // Allow cross-origin for development
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get POST data
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data || !isset($data['event'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid request data']);
    exit;
}

$event = $data['event'];

// Define allowed events for security
$allowedEvents = ['home_to_bridge_click', 'bridge_to_hatc_click'];

if (!in_array($event, $allowedEvents)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid event']);
    exit;
}

// Path to clicks.json
$jsonFile = __DIR__ . '/clicks.json';

// Initialize counters if file doesn't exist
if (!file_exists($jsonFile)) {
    $counters = [
        'home_to_bridge_click' => 0,
        'bridge_to_hatc_click' => 0
    ];
} else {
    $jsonContent = file_get_contents($jsonFile);
    $counters = json_decode($jsonContent, true);
    if (!$counters) {
        $counters = [
            'home_to_bridge_click' => 0,
            'bridge_to_hatc_click' => 0
        ];
    }
}

// Increment the counter for the event
if (isset($counters[$event])) {
    $counters[$event]++;
}

// Write back to file with locking for thread safety
$fp = fopen($jsonFile, 'c+');
if (flock($fp, LOCK_EX)) {
    ftruncate($fp, 0);
    fwrite($fp, json_encode($counters, JSON_PRETTY_PRINT));
    fflush($fp);
    flock($fp, LOCK_UN);
}
fclose($fp);

// Return the updated counters
echo json_encode($counters);
