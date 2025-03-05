// Correção para máscara do telefone
$('#telefone').mask('(00) 00000-0000', {
    placeholder: '(DDD) 12345-6789'
});

// Correção para máscara do CPF
$('#cpf').mask('000.000.000-00', {
    placeholder: '123.456.789-00'
});

// Correção para máscara do CEP
$('#cep').mask('00000-000', {
    placeholder: '012345-678'
});

// Validação do formulário
$('form').validate({
    rules: {
        nome: {
            required: true // Erro: "requerido" está errado, o correto é "required"
        },
        email: {
            required: true, // Erro: "requerido" está errado, o correto é "required"
            email: true
        },
        telefone: {
            required: true // Erro: "requerido" está errado, o correto é "required"
        },
        endereco: {
            required: true // Erro: "requerido" está errado, o correto é "required"
        },
        cep: {
            required: true // Erro: "requerido" está errado, o correto é "required"
        },
        cpf: {
            required: true // Erro: "requerido" está errado, o correto é "required"
        },
    },
    submitHandler: function (form) {
        alert("Sua requisição foi enviada para análise, parabéns pela aquisição!");
        form.reset();
    },
    invalidHandler: function (form, validator) {
        alert("Por favor, preencha os campos para prosseguir com a compra!");
    }
});
