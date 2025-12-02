// Header Moderno
class AppHeader extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                header { background: #1e293b; color: #f8fafc; padding: 1.5rem; text-align: center; border-bottom: 3px solid #6366f1; box-shadow: 0 4px 6px rgba(0,0,0,0.3); }
                h1 { margin: 0 0 10px 0; font-family: 'Segoe UI', sans-serif; letter-spacing: 1px; }
                nav { margin-top: 15px; }
                a { color: #cbd5e1; text-decoration: none; margin: 0 15px; font-weight: 600; font-size: 1.1rem; transition: color 0.3s; }
                a:hover { color: #6366f1; text-shadow: 0 0 8px rgba(99, 102, 241, 0.5); }
            </style>
            <header>
                <h1>Site Trabalho III</h1>
                <nav>
                    <a href="index.html">Pesquisa Pokemon</a>
                    <a href="dashboard.html">Consume 3 API</a>
                </nav>
            </header>
        `;
    }
}

class AppFooter extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                footer { background: #0f172a; color: #64748b; text-align: center; padding: 15px; margin-top: 40px; border-top: 1px solid #334155; }
                p { font-size: 0.85rem; font-family: sans-serif; }
            </style>
            <footer>
                <p>Trabalho III</p>
            </footer>
        `;
    }
}

customElements.define('app-header', AppHeader);
customElements.define('app-footer', AppFooter);