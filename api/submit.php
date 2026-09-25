<?php
/**
 * GET IMPECCABLE — FORM SUBMISSION ENDPOINT
 *
 * POST /api/submit.php  with JSON body:
 *   { "type": "contact|newsletter|partner|delegate|donation|class|opportunity",
 *     ...fields }
 *
 * Stores the data in MySQL via prepared statements and returns JSON.
 */
require_once __DIR__ . '/db.php';

function json_input(): array
{
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function fail(string $message): void
{
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $message]);
    exit;
}

function ok(array $extra = []): void
{
    echo json_encode(array_merge(['ok' => true], $extra));
    exit;
}

function clean(?string $value): ?string
{
    return ($value === null) ? null : trim($value);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$input = json_input();
$type  = $input['type'] ?? '';

switch ($type) {
    case 'newsletter':
        $email = filter_var(clean($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
        if (!$email) {
            fail('A valid email is required.');
        }
        $stmt = db()->prepare('INSERT INTO newsletter_subscribers (email) VALUES (:email)');
        $stmt->execute(['email' => $email]);
        ok(['message' => 'Subscribed successfully.']);

    case 'contact':
        $name    = clean($input['name'] ?? '');
        $email   = filter_var(clean($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
        $subject = clean($input['subject'] ?? '');
        $message = clean($input['message'] ?? '');
        if (!$name || !$email || !$message) {
            fail('Name, email and message are required.');
        }
        $stmt = db()->prepare(
            'INSERT INTO contact_messages (name, email, subject, message)
             VALUES (:name, :email, :subject, :message)'
        );
        $stmt->execute([
            'name'    => $name,
            'email'   => $email,
            'subject' => $subject,
            'message' => $message,
        ]);
        ok(['message' => 'Message received. We will reply within 48 hours.']);

    case 'partner':
        $name       = clean($input['name'] ?? '');
        $email      = filter_var(clean($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
        $org        = clean($input['organization'] ?? '');
        $type_      = clean($input['partnership_type'] ?? '');
        $message    = clean($input['message'] ?? '');
        if (!$name || !$email) {
            fail('Name and email are required.');
        }
        $stmt = db()->prepare(
            'INSERT INTO partnership_applications (name, email, organization, partnership_type, message)
             VALUES (:name, :email, :organization, :partnership_type, :message)'
        );
        $stmt->execute([
            'name'             => $name,
            'email'            => $email,
            'organization'     => $org,
            'partnership_type' => $type_,
            'message'          => $message,
        ]);
        ok(['message' => 'Partnership application received. We will reach out soon.']);

    case 'delegate':
        $name       = clean($input['name'] ?? '');
        $email      = filter_var(clean($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
        $country    = clean($input['country'] ?? '');
        $age        = clean($input['age'] ?? '');
        $motivation = clean($input['motivation'] ?? '');
        if (!$name || !$email) {
            fail('Name and email are required.');
        }
        $stmt = db()->prepare(
            'INSERT INTO delegate_applications (name, email, country, age, motivation)
             VALUES (:name, :email, :country, :age, :motivation)'
        );
        $stmt->execute([
            'name'       => $name,
            'email'      => $email,
            'country'    => $country,
            'age'        => $age,
            'motivation' => $motivation,
        ]);
        ok(['message' => 'Delegate application received. We will get back to you soon.']);

    case 'donation':
        $name      = clean($input['name'] ?? '');
        $email     = filter_var(clean($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
        $amount    = clean($input['amount'] ?? '');
        $frequency = clean($input['frequency'] ?? 'one-time');
        $cause     = clean($input['cause'] ?? '');
        if (!$email) {
            fail('A valid email is required.');
        }
        $stmt = db()->prepare(
            'INSERT INTO donations (name, email, amount, frequency, cause)
             VALUES (:name, :email, :amount, :frequency, :cause)'
        );
        $stmt->execute([
            'name'      => $name,
            'email'     => $email,
            'amount'    => $amount,
            'frequency' => $frequency,
            'cause'     => $cause,
        ]);
        ok(['message' => 'Thank you! Your pledge has been recorded.']);

    case 'class':
        $name      = clean($input['name'] ?? '');
        $email     = filter_var(clean($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
        $className = clean($input['class_name'] ?? '');
        if (!$email || !$className) {
            fail('Email and class are required.');
        }
        $stmt = db()->prepare(
            'INSERT INTO class_reservations (name, email, class_name) VALUES (:name, :email, :class_name)'
        );
        $stmt->execute([
            'name'       => $name,
            'email'      => $email,
            'class_name' => $className,
        ]);
        ok(['message' => 'Reservation received. See you in class!']);

    case 'opportunity':
        $name     = clean($input['name'] ?? '');
        $email    = filter_var(clean($input['email'] ?? ''), FILTER_VALIDATE_EMAIL);
        $interest = clean($input['interest'] ?? '');
        if (!$email) {
            fail('A valid email is required.');
        }
        $stmt = db()->prepare(
            'INSERT INTO opportunity_signups (name, email, interest) VALUES (:name, :email, :interest)'
        );
        $stmt->execute([
            'name'     => $name,
            'email'    => $email,
            'interest' => $interest,
        ]);
        ok(['message' => 'You are on the list! We will notify you soon.']);

    default:
        fail('Unknown submission type.');
}