const produtos = [

{
    id:1,
    nome:"Smartphone Galaxy",
    preco:2499.90,
    imagem:"assets/images/celular.png",

    descricao:"Smartphone premium com excelente desempenho para trabalho, estudos e entretenimento.",

    especificacoes:[
        "Tela AMOLED 6.7",
        "256GB de armazenamento",
        "8GB RAM",
        "Câmera 108MP"
    ]
},

{
    id:2,
    nome:"Notebook Ultra",
    preco:4999.90,
    imagem:"assets/images/notebook.png",

    descricao:"Notebook de alta performance para produtividade e multitarefas.",

    especificacoes:[
        "Intel Core i7",
        "16GB RAM",
        "SSD 512GB",
        "Tela Full HD"
    ]
},

{
    id:3,
    nome:"Relógio Digital",
    preco:299.90,
    imagem:"assets/images/relogio.png",

    descricao:"Monitoramento de atividades físicas e notificações inteligentes.",

    especificacoes:[
        "Bluetooth",
        "Monitor cardíaco",
        "Resistente à água",
        "Bateria 7 dias"
    ]
},

{
    id:4,
    nome:"Fone Bluetooth",
    preco:199.90,
    imagem:"assets/images/fone.png",

    descricao:"Áudio de alta qualidade com conexão sem fio.",

    especificacoes:[
        "Bluetooth 5.3",
        "Cancelamento de ruído",
        "20h de bateria",
        "Microfone integrado"
    ]
}

];

const productsContainer =
document.getElementById("products-container");

function carregarProdutos(){

    if(!productsContainer) return;

    produtos.forEach(produto=>{

        productsContainer.innerHTML += `

        <div class="product-card">

            <img src="${produto.imagem}" alt="${produto.nome}">

            <div class="product-info">

                <h3>${produto.nome}</h3>

                <p class="product-price">
                    R$ ${produto.preco.toFixed(2)}
                </p>

                <button onclick="adicionarAoCarrinho(${produto.id})">
                    Adicionar ao Carrinho
                </button>

            </div>

        </div>
        `;
    });
}

function adicionarAoCarrinho(id){

    let carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

    const produto =
    produtos.find(p => p.id === id);

    const existente =
    carrinho.find(item => item.id === id);

    if(existente){

        existente.quantidade++;

    }else{

        carrinho.push({

            ...produto,

            quantidade:1

        });
    }

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    atualizarContador();
}

function atualizarContador(){

    const carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

    const contador =
    document.getElementById("cart-count");

    if(contador){

        contador.textContent =
        carrinho.length;
    }
}

/* CARROSSEL */

const slides =
document.querySelectorAll(".slide");

const next =
document.querySelector(".next");

const prev =
document.querySelector(".prev");

let current = 0;

function mostrarSlide(index){

    slides.forEach(slide =>
        slide.classList.remove("active")
    );

    slides[index].classList.add("active");
}

if(next && prev){

    next.addEventListener("click",()=>{

        current++;

        if(current >= slides.length){

            current = 0;
        }

        mostrarSlide(current);
    });

    prev.addEventListener("click",()=>{

        current--;

        if(current < 0){

            current = slides.length - 1;
        }

        mostrarSlide(current);
    });

    setInterval(()=>{

        current++;

        if(current >= slides.length){

            current = 0;
        }

        mostrarSlide(current);

    },5000);
}

function carregarCatalogo(){

    const catalogo =
    document.getElementById(
        "catalog-products"
    );

    if(!catalogo) return;

    produtos.forEach(produto=>{

        catalogo.innerHTML += `

        <div class="product-card">

            <img
                src="${produto.imagem}"
                alt="${produto.nome}">

            <div class="product-info">

                <h3>${produto.nome}</h3>

                <p class="product-description">

                    ${produto.descricao}

                </p>

                <p class="product-price">

                    R$ ${produto.preco.toFixed(2)}

                </p>

                <div class="product-actions">

                    <a
                        href="produto.html?id=${produto.id}"
                        class="details-btn">

                        Ver Detalhes

                    </a>

                    <button
                        onclick="adicionarAoCarrinho(${produto.id})">

                        Adicionar ao Carrinho

                    </button>

                </div>

            </div>

        </div>

        `;
    });
}

function carregarProduto(){

    const container =
    document.getElementById("product-details");

    if(!container) return;

    const params =
    new URLSearchParams(window.location.search);

    const id =
    Number(params.get("id"));

    const produto =
    produtos.find(p => p.id === id);

    if(!produto){

        container.innerHTML = `
            <h2>Produto não encontrado.</h2>
        `;

        return;
    }

    container.innerHTML = `

    <div class="product-layout">

        <div class="product-image">

            <img
                src="${produto.imagem}"
                alt="${produto.nome}">
        </div>

        <div class="product-content">

            <h2>${produto.nome}</h2>

            <p class="product-description-full">

                ${produto.descricao}

            </p>

            <h3>Especificações</h3>

            <ul>

                ${produto.especificacoes
                    .map(item => `<li>${item}</li>`)
                    .join("")}

            </ul>

            <p class="product-price-large">

                R$ ${produto.preco.toFixed(2)}

            </p>

            <button
                onclick="adicionarAoCarrinho(${produto.id})">

                Adicionar ao Carrinho

            </button>

        </div>

    </div>
    `;

    carregarRelacionados(id);
}

function carregarRelacionados(produtoAtual){

    const container =
    document.getElementById("related-products");

    if(!container) return;

    const relacionados =
    produtos.filter(
        produto => produto.id !== produtoAtual
    );

    relacionados.forEach(produto => {

        container.innerHTML += `

        <div class="product-card">

            <img
                src="${produto.imagem}"
                alt="${produto.nome}">

            <div class="product-info">

                <h3>${produto.nome}</h3>

                <p class="product-price">

                    R$ ${produto.preco.toFixed(2)}

                </p>

                <a
                    href="produto.html?id=${produto.id}"
                    class="details-btn">

                    Ver Produto

                </a>

            </div>

        </div>

        `;

    });
}

function carregarCarrinho(){

    const container =
    document.getElementById("cart-items");

    if(!container) return;

    const carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

    if(carrinho.length === 0){

        container.innerHTML = `

            <div class="empty-cart">

                <h2>
                    Seu carrinho está vazio.
                </h2>

            </div>

        `;

        return;
    }

    let total = 0;

    container.innerHTML = "";

    carrinho.forEach(item => {

        const subtotal =
        item.preco * item.quantidade;

        total += subtotal;

        container.innerHTML += `

        <div class="cart-item">

            <img
                src="${item.imagem}"
                alt="${item.nome}">

            <div class="cart-item-info">

                <h3>${item.nome}</h3>

                <p>
                    R$ ${item.preco.toFixed(2)}
                </p>

            </div>

            <div class="quantity-controls">

                <button
                    onclick="alterarQuantidade(${item.id},-1)">

                    -

                </button>

                <span>
                    ${item.quantidade}
                </span>

                <button
                    onclick="alterarQuantidade(${item.id},1)">

                    +

                </button>

            </div>

            <div>

                R$ ${subtotal.toFixed(2)}
            </div>

            <button
                class="remove-btn"
                onclick="removerItem(${item.id})">

                Remover

            </button>

        </div>

        `;
    });

    const totalElement =
    document.getElementById("cart-total");

    if(totalElement){

        totalElement.textContent =
        `R$ ${total.toFixed(2)}`;
    }
}

function alterarQuantidade(id, valor){

    let carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

    const item =
    carrinho.find(produto => produto.id === id);

    if(!item) return;

    item.quantidade += valor;

    if(item.quantidade <= 0){

        carrinho =
        carrinho.filter(
            produto => produto.id !== id
        );
    }

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    carregarCarrinho();

    atualizarContador();
}

function removerItem(id){

    let carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

    carrinho =
    carrinho.filter(
        produto => produto.id !== id
    );

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    carregarCarrinho();

    atualizarContador();
}

function limparCarrinho(){

    localStorage.removeItem("carrinho");

    carregarCarrinho();

    atualizarContador();
}

function atualizarContador(){

    const carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

    let totalItens = 0;

    carrinho.forEach(item => {

        totalItens += item.quantidade;
    });

    const contador =
    document.getElementById("cart-count");

    if(contador){

        contador.textContent =
        totalItens;
    }
}

function carregarCheckout(){

    const container =
    document.getElementById("checkout-items");

    if(!container) return;

    const carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

    let total = 0;

    carrinho.forEach(item => {

        const subtotal =
        item.preco * item.quantidade;

        total += subtotal;

        container.innerHTML += `

        <div class="checkout-item">

            <span>

                ${item.nome}
                (${item.quantidade})

            </span>

            <span>

                R$ ${subtotal.toFixed(2)}

            </span>

        </div>

        `;
    });

    document.getElementById(
        "checkout-total"
    ).textContent =

    `R$ ${total.toFixed(2)}`;
}

function finalizarCompra(event){

    event.preventDefault();

    const carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];

    if(carrinho.length === 0){

        alert(
            "Seu carrinho está vazio."
        );

        return;
    }

    alert(
        "Pedido realizado com sucesso!"
    );

    localStorage.removeItem(
        "carrinho"
    );

    atualizarContador();

    window.location.href =
    "index.html";
}

const checkoutForm =
document.getElementById(
    "checkout-form"
);

if(checkoutForm){

    checkoutForm.addEventListener(
        "submit",
        finalizarCompra
    );
}

const contactForm =
document.getElementById("contact-form");

if(contactForm){

    contactForm.addEventListener("submit", (e)=>{

        e.preventDefault();

        alert(
            "Mensagem enviada com sucesso!"
        );

        contactForm.reset();

    });
}

carregarProdutos();
carregarCatalogo();
carregarProduto();
carregarCarrinho();
carregarCheckout();
atualizarContador();