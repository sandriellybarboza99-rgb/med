document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formAgendamento');
    
    if (form) {
        form.addEventListener('submit', salvarAgendamento);
    }
});

function validarLogin(event) {
    event.preventDefault();

    const usuarioValido = "admin"
    const senhaValida = "12345"

    const usuarioInput = document.getElementById("usuario").value
    const senhaInput = document.getElementById("password").value
    const mensagemErro = document.getElementById("mensagem-erro")
    mensagemErro.textContent = ""

    console.log(usuarioInput);
    console.log(senhaInput);

    const vlrUsuario = usuarioInput.value
    const vlrSenha = senhaInput.value

    if(usuarioValido==usuarioInput && senhaValida==senhaInput){
        alert("Login realizado com sucesso!")
        window.location.href = "agendamento.html";
    }else{ 
        mensagemErro.textContent = "Usuário ou senha inválidos. Tente novamente."
        usuarioInput.focus()
        usuarioInput.value = ""
        senhaInput.value = ""
    }
}

function definirDataMinima() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0"); 
    const dia = String(hoje.getDate()).padStart(2, "0");
    const dataMinima = `${ano}-${mes}-${dia}`;
    const dataInput = document.getElementById("data");
    if (dataInput) {
        dataInput.min = dataMinima;
    }
}

document.addEventListener('DOMContentLoaded', definirDataMinima);

function salvarAgendamento(event){ 
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const contato = document.getElementById("contato").value;
    const idade = document.getElementById("idade").value;
    const data = document.getElementById("data").value;
    const horario = document.getElementById("horario").value
    const especialidade = document.getElementById("especialidade-select").value; 
    const convenio = document.querySelector('input[name="convenio"]:checked')?.value
    const servicosCheckbox = document.querySelectorAll('input[name="servico"]:checked');
    
    
    const servicosSelecionados = Array.from(servicosCheckbox).map(x => x.value);
    const sintomas = document.getElementById("sintomas").value
    const medico = document.querySelector(".medico").value;
    console.log(medico);
     

    const usuario = {
        nome,
        email,
        contato,
        idade,
        data,
        horario,
        especialidade,
        convenio,
        servicosSelecionados, 
        sintomas,
        medico,
    };

    localStorage.setItem("salvarAgendamento", JSON.stringify(usuario));
    document.getElementById("formAgendamento").reset ();
    document.getElementById("btnsalvar").textContent = "Salvar Agendamento";
    alert("Consulta agendada com sucesso!")
    console.log(usuario)
}
