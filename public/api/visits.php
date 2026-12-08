<?php
// TatilHesap public visit counter (runs on the cPanel host; GitHub Pages has no
// PHP, so there the request fails and the footer badge simply stays hidden).
//
//   GET  /api/visits.php  -> {"total":N,"today":N}            (read only)
//   POST /api/visits.php  -> counts this visitor, same JSON back
//
// A visitor is counted at most once per day: we keep a salted hash of the IP
// for the current day only (never the IP itself) and drop the whole list at
// midnight (Europe/Istanbul). Refreshing or spamming POST does not inflate it.

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'GET' && $method !== 'POST') {
    http_response_code(405);
    header('Allow: GET, POST');
    echo '{"error":"method"}';
    exit;
}

date_default_timezone_set('Europe/Istanbul');
const MAX_DAILY_HASHES = 50000; // bounds the file size on a traffic spike

$dir = __DIR__ . '/data';
if (!is_dir($dir) && !@mkdir($dir, 0750, true)) {
    http_response_code(500);
    echo '{"error":"storage"}';
    exit;
}
// Belt and braces: Apache already refuses ".ht*" files, this denies the folder too.
if (!is_file("$dir/.htaccess")) {
    @file_put_contents("$dir/.htaccess", "Require all denied\nDeny from all\n");
}

$fh = @fopen("$dir/.htvisits.json", 'c+');
if ($fh === false || !flock($fh, $method === 'POST' ? LOCK_EX : LOCK_SH)) {
    http_response_code(500);
    echo '{"error":"storage"}';
    exit;
}

$raw = stream_get_contents($fh);
$state = json_decode($raw ?: '', true);
if (!is_array($state)) {
    $state = ['total' => 0, 'day' => '', 'today' => 0, 'salt' => '', 'seen' => []];
}

$day = date('Y-m-d');
$changed = false;
if (($state['day'] ?? '') !== $day) {
    $state['day'] = $day;
    $state['today'] = 0;
    $state['seen'] = [];
    $state['salt'] = bin2hex(random_bytes(16)); // new salt daily: hashes can't be linked across days
    $changed = true;
}

if ($method === 'POST') {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    $key = substr(hash('sha256', $state['salt'] . '|' . $ip), 0, 16);
    if (!isset($state['seen'][$key])) {
        if (count($state['seen']) < MAX_DAILY_HASHES) $state['seen'][$key] = 1;
        $state['total'] = (int) $state['total'] + 1;
        $state['today'] = (int) $state['today'] + 1;
        $changed = true;
    }
}

if ($changed && $method === 'POST') {
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($state));
    fflush($fh);
}
flock($fh, LOCK_UN);
fclose($fh);

echo json_encode(['total' => (int) $state['total'], 'today' => (int) $state['today']]);
