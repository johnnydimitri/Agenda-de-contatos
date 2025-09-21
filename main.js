const form = document.getElementById('contacts');
const nome = [];
const tel = [];

let linhas = '';


form.addEventListener('submit', function(e){
    e.preventDefault();

    adicionaLinha();
})

function adicionaLinha() {
    const nomeInput = document.getElementById('nome-input');
    const telInput = document.getElementById('tel-input');

    if (nome.includes(nomeInput.value)) {
        alert(`Este contato ja existe`);

    } else {
        nome.push(nomeInput.value);
        tel.push(parseFloat(telInput.value));

        let linha = '<tr>';
        linha += `<td>${nomeInput.value}</td>`;
        linha += `<td>${telInput.value}</td>`;
        linha += `</tr>`;

        linhas += linha;

        proximoContato();
    }

    nomeInput.value = '';
    telInput.value = '';
}

function proximoContato() {
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = linhas;
}

