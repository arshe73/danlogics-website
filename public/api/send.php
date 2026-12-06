<?php
/**
 * Danlogics website form handler (replaces Blink's email service).
 * Receives JSON from the site's forms and emails it to the team.
 *
 * Configure recipients below. Uses PHP mail() on Hostinger; the From address
 * must be on danlogics.com for good deliverability.
 */

declare(strict_types=1);

const RECIPIENTS   = ['info@danlogics.com', 'arshad.anjum@gmail.com'];
const FROM_ADDRESS = 'website@danlogics.com';
const FROM_NAME    = 'Danlogics Website';
const MAX_FIELD    = 5000;   // characters per field
const RATE_LIMIT   = 5;      // submissions per IP ...
const RATE_WINDOW  = 600;    // ... per 10 minutes

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// Same-site requests only
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !preg_match('#^https://([a-z0-9-]+\.)?danlogics\.com$#i', $origin)) {
    respond(403, ['ok' => false, 'error' => 'Forbidden']);
}

$raw = file_get_contents('php://input', false, null, 0, 64 * 1024);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'Invalid request']);
}

// Honeypot: real visitors never fill this hidden field
if (!empty($data['website'])) {
    respond(200, ['ok' => true]);
}

// Simple per-IP rate limit
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/dl_form_' . hash('sha256', $ip);
$now = time();
$hits = [];
if (is_file($bucket)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($bucket))),
        fn($t) => $t > $now - RATE_WINDOW
    );
}
if (count($hits) >= RATE_LIMIT) {
    respond(429, ['ok' => false, 'error' => 'Too many submissions. Please email info@danlogics.com.']);
}
$hits[] = $now;
@file_put_contents($bucket, implode(',', $hits), LOCK_EX);

$kinds = [
    'brief'   => 'Project Brief',
    'project' => 'New Project Request',
    'session' => 'Strategy Session Request',
];
$kind = (string) ($data['kind'] ?? '');
if (!isset($kinds[$kind])) {
    respond(400, ['ok' => false, 'error' => 'Unknown form']);
}

$fields = is_array($data['fields'] ?? null) ? $data['fields'] : [];
$clean = [];
foreach ($fields as $label => $value) {
    if (is_array($value)) {
        $value = implode(', ', array_map('strval', $value));
    }
    $label = mb_substr(trim(preg_replace('/[\r\n]+/', ' ', (string) $label)), 0, 60);
    $value = mb_substr(trim((string) $value), 0, MAX_FIELD);
    if ($label !== '') {
        $clean[$label] = $value;
    }
}

$name  = $clean['Name'] ?? '';
$email = $clean['Email'] ?? '';
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Please provide your name and a valid email address.']);
}

$company = $clean['Company'] ?? '';
$subjectWho = preg_replace('/[\r\n]+/', ' ', $company !== '' ? $company : $name);
$subject = $kinds[$kind] . ': ' . mb_substr($subjectWho, 0, 80);

// Plain-text body
$text = $kinds[$kind] . " — danlogics.com\n\n";
foreach ($clean as $label => $value) {
    $text .= $label . ': ' . ($value !== '' ? $value : '—') . "\n";
}
$text .= "\nSent " . gmdate('Y-m-d H:i') . " UTC from " . $ip . "\n";

// HTML body (all values escaped)
$rows = '';
foreach ($clean as $label => $value) {
    $rows .= '<tr><td style="padding:8px 12px 8px 0;color:#666;font-size:13px;vertical-align:top;white-space:nowrap">'
        . htmlspecialchars($label, ENT_QUOTES, 'UTF-8')
        . '</td><td style="padding:8px 0;font-size:14px;white-space:pre-wrap">'
        . nl2br(htmlspecialchars($value !== '' ? $value : '—', ENT_QUOTES, 'UTF-8'))
        . '</td></tr>';
}
$html = '<div style="font-family:Arial,sans-serif;color:#111;max-width:640px">'
    . '<h2 style="color:#0047FF;margin:0 0 16px">' . htmlspecialchars($kinds[$kind], ENT_QUOTES, 'UTF-8') . '</h2>'
    . '<table style="border-collapse:collapse;width:100%">' . $rows . '</table></div>';

$boundary = 'dl_' . bin2hex(random_bytes(12));
$headers = [
    'MIME-Version: 1.0',
    'From: ' . FROM_NAME . ' <' . FROM_ADDRESS . '>',
    'Reply-To: ' . preg_replace('/[\r\n]+/', '', $name) . ' <' . $email . '>',
    'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
    'X-Mailer: danlogics-website',
];
$body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$text\r\n"
    . "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$html\r\n"
    . "--$boundary--";

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$sent = mail(implode(', ', RECIPIENTS), $encodedSubject, $body, implode("\r\n", $headers), '-f' . FROM_ADDRESS);

if (!$sent) {
    error_log('danlogics form: mail() failed for ' . $kind);
    respond(500, ['ok' => false, 'error' => 'Could not send. Please email info@danlogics.com.']);
}

respond(200, ['ok' => true]);
