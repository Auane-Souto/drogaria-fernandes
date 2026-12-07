# Site Drogaria Fernandes

Projeto estático em HTML, CSS e JavaScript, pronto para personalização e hospedagem.

## Como visualizar
1. Extraia o ZIP.
2. Abra `index.html` no navegador. Para desenvolvimento, recomenda-se a extensão Live Server do VS Code.
3. Para publicar, envie `index.html`, `style.css` e `script.js` para a pasta pública do seu domínio na hospedagem.

## Personalizações obrigatórias antes de publicar
- A logo enviada já está aplicada no cabeçalho e no rodapé (`logo-drogaria-fernandes.webp`).
- A foto enviada de Etanio Fernandes já está aplicada no banner e na seção do farmacêutico (`etanio-fernandes.webp`).
- Confirmar endereço completo, horário de funcionamento, serviços realmente oferecidos e canais oficiais.
- Trocar os produtos e preços demonstrativos pelos dados reais e revisar disponibilidade.
- Configurar integração com estoque/ERP caso queira atualização automática de estoque. O projeto atual não possui backend nem banco de dados.
- Verificar com a farmácia e responsável técnico a conformidade sanitária, publicidade farmacêutica, venda/dispensação de medicamentos, LGPD e regras aplicáveis antes de disponibilizar catálogo e pedidos online.

## Funcionalidades implementadas
- Layout responsivo para desktop e celular.
- Menu mobile.
- Busca por nome/descrição e filtro por categoria.
- Catálogo demonstrativo com cards.
- Carrinho no navegador e controle de quantidade.
- Envio do resumo do pedido para o WhatsApp informado.
- Atalhos individuais para consultar produto.
- Botão flutuante do WhatsApp.
- Metadados SEO básicos.

## Limitações importantes
O carrinho apenas prepara uma mensagem no WhatsApp. Não processa pagamento, não reserva estoque e não confirma compra. O estoque e os preços não são sincronizados automaticamente. Para isso será necessário backend/API e integração com o sistema da drogaria.
