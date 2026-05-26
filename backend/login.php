<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include("conexao.php");

$dados = json_decode(file_get_contents("php://input"), true);

$email = $dados["email"];
$senha = $dados["senha"];

/* ===================================
   BUSCA USUÁRIO
=================================== */

$sql = "SELECT * FROM usuarios WHERE email = ?";

$stmt = $conexao->prepare($sql);

$stmt->bind_param("s", $email);

$stmt->execute();

$resultado = $stmt->get_result();

/* ===================================
   VERIFICA LOGIN
=================================== */

if ($resultado->num_rows > 0) {

    $usuario = $resultado->fetch_assoc();

    if (password_verify($senha, $usuario["senha"])) {

        echo json_encode([
            "sucesso" => true,
            "mensagem" => "Login realizado!",
            "usuario" => [
                "id" => $usuario["id"],
                "nome" => $usuario["nome"],
                "email" => $usuario["email"]
            ]
        ]);

    } else {

        echo json_encode([
            "sucesso" => false,
            "mensagem" => "Senha incorreta"
        ]);

    }

} else {

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Usuário não encontrado"
    ]);

}

?>