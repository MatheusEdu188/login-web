const lista = [
    {
        nome: "luiz",
        senha: "1227"
    },
    {
        nome: "sun",
        senha: "1234"
    }
]



const form = document.getElementById('form-login');
const main = document.querySelector('main');


form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const nome = document.getElementById('name-user').value;
    const senha = document.getElementById('password-user').value;

    const usuario = lista.find(user => user.nome === nome && user.senha === senha);

    if(usuario){
        const modal = document.createElement("div");
        modal.setAttribute("id", "background-modal");
        modal.innerHTML = `
            <aside id="modal-logou">
                <h2 id="titulo-logou">Parabéns!!</h2>
                <p>Você está logado!!</p>
            </aside>
        `;

        main.appendChild(modal);

        
       
    }else{
        alert("usuario não encontrado")
    }



})


//embora não seja utilizado em projetos reais esse tipo de validação para login, fiz esse modelo para treinar meu js