<?php
session_start();

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Disposition, Content-Type, Content-Length, Accept-Encoding");
header("Content-type:application/json");

$data = json_decode(file_get_contents("php://input"));
include("./DataBase.php");

function generateToken($length = 32)
{
    if (function_exists('random_bytes')) {
        return bin2hex(random_bytes($length));
    } elseif (function_exists('openssl_random_pseudo_bytes')) {
        return bin2hex(openssl_random_pseudo_bytes($length));
    } else {
        $token = '';
        for ($i = 0; $i < $length; $i++) {
            $token .= dechex(mt_rand(0, 15));
        }
        return $token;
    }
}

switch ($data->type) {
    case 'loginIn':
        $DB = new DataBase();

        $login = $data->login;
        $password = $data->password;

        $query = "SELECT * FROM user WHERE login = '$login' and password = '$password'";

        if ($DB->query($query)) {
            $_SESSION['user'] = $login;
            $token = generateToken();
            $_SESSION['token'] = $token;
            echo json_encode(['success' => true, 'token' => $token]);
        } else {
            echo json_encode(['success' => false]);
        }
        break;

    case 'checkSession':
        if (isset($_SESSION['user']) && isset($_SESSION['token']) && $_SESSION['token'] === $data->token) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false]);
        }
        break;


    case 'slideGET':
        $filePath = "../data/slider.json";
        if (file_exists($filePath)) {
            echo file_get_contents($filePath);
        } else {
            echo json_encode(['error' => 'File not found']);
        }

        break;

    case 'slidePOST':
        $filePath = "../data/slider.json";
        if (isset($data->content)) {
            file_put_contents($filePath, json_encode($data->content, JSON_PRETTY_PRINT));
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['error' => 'Invalid data']);
        }

        break;

    case 'homeGET':
        $filePath = "../data/dataBase.json";
        if (file_exists($filePath)) {
            echo file_get_contents($filePath);
        } else {
            echo json_encode(['error' => 'File not found']);
        }

        break;

    default:

        echo json_encode(['success' => false]);
        break;
}
?>