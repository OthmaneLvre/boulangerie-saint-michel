<?php

declare(strict_types=1);

header('Content-Type: text/plain; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

// Réponse HTTP
function respond(int $status, string $message): void
{
    http_response_code($status);
    echo $message;
    exit;
}

// Vérification de la méthode HTTP
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, 'Méthode non autorisée.');
}

// Récupération sécurisée des données
function getInput(string $key): string
{
    $value = $_POST[$key] ?? '';

    return is_string($value) ? trim($value) : '';
}

$name = getInput('name');
$email = getInput('email');
$message = getInput('message');
$website = getInput('website');

// Protection antispam : honeypot
if ($website !== '') {
    respond(400, 'Requête invalide.');
}

// Validation du nom
if ($name === '' || mb_strlen($name) > 100) {
    respond(422, 'Veuillez renseigner un nom valide.');
}

// Validation de l'adresse e-mail
if (
    strlen($email) > 254 ||
    preg_match('/[\r\n]/', $email) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    respond(422, 'Veuillez renseigner une adresse e-mail valide.');
}

// Validation du message
if ($message === '' || mb_strlen($message) > 3000) {
    respond(422, 'Veuillez renseigner un message valide.');
}

// Configuration de la messagerie
$to = 'contact@boulangerie-saint-michel.fr';
$from = 'contact@boulangerie-saint-michel.fr';
$subject = 'Nouveau message depuis le site';

// En-têtes du message
$headers = [
    'From' => $from,
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8'
];

// Contenu du message
$body = "Nouveau message depuis le site Saint-Michel\n\n";
$body .= "Nom : {$name}\n";
$body .= "Email : {$email}\n\n";
$body .= "Message :\n{$message}\n";

// Envoi du message
try {
    if (!mail($to, $subject, $body, $headers)) {
        error_log('Saint-Michel : échec de la fonction mail().');

        respond(
            500,
            'Impossible d’envoyer votre message actuellement.'
        );
    }

    respond(
        200,
        'Merci pour votre message. Nous vous répondrons prochainement.'
    );

} catch (Throwable $exception) {
    error_log('Saint-Michel : ' . $exception->getMessage());

    respond(
        500,
        'Une erreur est survenue. Veuillez réessayer ultérieurement.'
    );
}
