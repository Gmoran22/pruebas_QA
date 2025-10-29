class pageHome {

    getBookList() {
        return cy.get('.d-flex.justify-content-start.card-deck-container.mb-4')
    }

    amountCart(amount) {
        cy.get('#mat-badge-content-0').contains(amount).should('be.visible');
    }

    addToCart() {
        return cy.get('button').contains('Add to Cart');
    }

    oneItemCart() {
        return cy.contains('One Item added to cart').should('be.visible');
    }

    buttonShoppingCart() {
        return cy.get('button').contains('shopping_cart');
    }

    buttonCheckOut() {
        return cy.get('button').contains('CheckOut');
    }

    buttonPlaceOrder() {
        return cy.get('button').contains('Place Order');
    }
    buttonBook() {
        return cy.get('.mat-mdc-cell.mdc-data-table__cell.cdk-cell.cdk-column-orderId.mat-column-orderId.ng-tns-c151581814-0.ng-star-inserted', { timeout: 10000 }).eq(0);
    }

    buttonBookCart() {
        return cy.get('.mat-mdc-row.mdc-data-table__row.cdk-row.example-detail-row.ng-tns-c151581814-0.ng-star-inserted').contains('Harry Potter and the Chamber of Secrets');
    }

    clickBook(){
        return cy.get('.mat-mdc-card.mdc-card.book-card.mat-elevation-z2').contains('Harry Potter and the Chamber of Secrets');
    }

    buttonBookWishlist(){
        return cy.get('button').contains('Add to Wishlist');
    }

    clickFavorite(){
        return cy.get('.mdc-icon-button.mat-mdc-icon-button.mat-mdc-button-base.mat-unthemed').eq(0).should('be.visible');
    }

    clickWishlist(){
        return cy.get('.mat-mdc-card-title.mat-h1').contains('My wishlist');
    }

    clickButtonFantasy(){
        return cy.get('.mat-mdc-list-item-unscoped-content.mdc-list-item__primary-text').contains('Fantasy');
    }

    clickBookFantasy(){
        return cy.get('.mat-mdc-card.mdc-card.book-card.mat-elevation-z2').contains('The Chose');
    }

    clickButtonBookCart(){
        return cy.get('.mdc-button__label').contains('Book Cart');
    }

} module.exports = new pageHome();