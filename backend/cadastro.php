<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include("conexao.php");

$dados = json_decode(file_get_contents("php://input"), true);

$nome = $dados["nome"];
$email = $dados["email"];
$senha = $dados["senha"];

/* ===================================
   CRIPTOGRAFA SENHA
=================================== */

$senhaCriptografada = password_hash($senha, PASSWORD_DEFAULT);

/* ===================================
   INSERE NO BANCO
=================================== */

$sql = "INSERT INTO usuarios (nome, email, senha)
VALUES (?, ?, ?)";

$stmt = $conexao->prepare($sql);

$stmt->bind_param(
    "sss",
    $nome,
    $email,
    $senhaCriptografada
);

/* ===================================
   RESPOSTA
=================================== */

if ($stmt->execute()) {

    echo json_encode([
        "sucesso" => true,
        "mensagem" => "Usuário cadastrado com sucesso!"
    ]);

} else {

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Erro ao cadastrar usuário"
    ]);

}

?>