// Sistema de Cursos e Compras
class CourseSystem {
    constructor() {
        this.cart = [];
        this.init();
    }

    init() {
        this.setupBuyButtons();
        this.setupModal();
        this.setupFilters();
    }

    setupBuyButtons() {
        const buyButtons = document.querySelectorAll('.btn-buy');
        
        buyButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const product = e.target.getAttribute('data-product');
                const price = e.target.getAttribute('data-price');
                this.showPurchaseModal(product, price);
            });
        });
    }

    setupModal() {
        this.modal = document.getElementById('purchaseModal');
        this.closeBtn = document.querySelector('.close');
        this.confirmBtn = document.getElementById('confirmPurchase');
        this.cancelBtn = document.getElementById('cancelPurchase');

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.hideModal());
        }

        if (this.confirmBtn) {
            this.confirmBtn.addEventListener('click', () => this.confirmPurchase());
        }

        if (this.cancelBtn) {
            this.cancelBtn.addEventListener('click', () => this.hideModal());
        }

        // Fechar modal clicando fora
        window.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.hideModal();
            }
        });
    }

    showPurchaseModal(product, price) {
        const modalProductInfo = document.getElementById('modalProductInfo');
        
        modalProductInfo.innerHTML = `
            <div class="purchase-details">
                <h3>${product}</h3>
                <div class="price">R$ ${price},00</div>
                <p>Você está prestes a adquirir este produto digital.</p>
                <div class="features-list">
                    <div>✅ Acesso Imediato</div>
                    <div>✅ Download Disponível</div>
                    <div>✅ Suporte 24/7</div>
                    <div>✅ Garantia de 7 Dias</div>
                </div>
            </div>
        `;

        this.currentProduct = { product, price };
        this.modal.style.display = 'block';
    }

    hideModal() {
        this.modal.style.display = 'none';
    }

    confirmPurchase() {
        const user = auth.getUserSession();
        
        if (this.currentProduct) {
            alert(`🎉 Parabéns ${user.name}!\n\nCompra realizada com sucesso!\n\nProduto: ${this.currentProduct.product}\nValor: R$ ${this.currentProduct.price},00\n\nOs detalhes de acesso foram enviados para seu e-mail.`);
            
            // Simular redirecionamento para área de membros
            setTimeout(() => {
                this.hideModal();
                // Em uma aplicação real, redirecionaria para a área de downloads
                alert('📧 Verifique seu e-mail para acessar os produtos!');
            }, 2000);
        }
        
        this.hideModal();
    }

    setupFilters() {
        // Filtros por categoria (poderia ser expandido)
        const filterButtons = document.createElement('div');
        filterButtons.className = 'filter-buttons';
        filterButtons.innerHTML = `
            <button class="btn filter-btn active" data-filter="all">Todos</button>
            <button class="btn filter-btn" data-filter="curso">Cursos</button>
            <button class="btn filter-btn" data-filter="ebook">E-books</button>
            <button class="btn filter-btn" data-filter="pacote">Pacotes</button>
        `;

        const container = document.querySelector('.container');
        const welcomeBanner = document.querySelector('.welcome-banner');
        container.insertBefore(filterButtons, welcomeBanner.nextSibling);

        this.setupFilterEvents();
    }

    setupFilterEvents() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Remover active de todos
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Adicionar active no clicado
                e.target.classList.add('active');
                
                const filter = e.target.getAttribute('data-filter');
                this.filterProducts(filter);
            });
        });
    }

    filterProducts(filter) {
        const products = document.querySelectorAll('.product-card');
        
        products.forEach(product => {
            if (filter === 'all') {
                product.style.display = 'block';
            } else {
                const category = product.getAttribute('data-category');
                product.style.display = category === filter ? 'block' : 'none';
            }
        });
    }
}

// Inicializar sistema de cursos quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('courses.html')) {
        new CourseSystem();
    }
});

// Adicionar CSS para filtros
const filterStyles = `
    .filter-buttons {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin: 20px 0;
        flex-wrap: wrap;
    }
    
    .filter-btn {
        background: #6c757d;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .filter-btn.active {
        background: #1e3c72;
    }
    
    .filter-btn:hover {
        transform: translateY(-2px);
    }
    
    .purchase-details {
        text-align: center;
        margin: 20px 0;
    }
    
    .purchase-details h3 {
        color: #1e3c72;
        margin-bottom: 10px;
    }
    
    .purchase-details .price {
        font-size: 28px;
        color: #28a745;
        font-weight: bold;
        margin: 15px 0;
    }
    
    .features-list {
        margin: 20px 0;
        text-align: left;
        display: inline-block;
    }
    
    .features-list div {
        padding: 5px 0;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = filterStyles;
document.head.appendChild(styleSheet);