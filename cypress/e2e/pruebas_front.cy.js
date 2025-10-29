import user from '../fixtures/user.json'
import pageHome from '../support/page_objects/pageHome'
import pageForm from '../support/page_objects/pageForm'

describe('Pruebas de front-end', () => {
  let token = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiR2FieW1vcmFuMjEiLCJzdWIiOiJVc2VyIiwianRpIjoiMjU0OWZiN2UtM2RhZi00YjE5LTlkZGEtNzM1NTFiNTE5ZmExIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiVXNlciIsInVzZXJJZCI6IjIwMDciLCJleHAiOjE3NjE2OTc2NjYsImlzcyI6Imh0dHBzOi8vbG9jYWxob3N0OjQ0MzY0LyIsImF1ZCI6Imh0dHBzOi8vbG9jYWxob3N0OjQ0MzY0LyJ9.tZ_qGcjNARBPuSy79cw7AyY5XyJ8CU1TtkKVvlTWZ5g';

  it('Comprar carrito exitosamente y visualizar orden de compra', () => {

    //PRECONDICION PARA ELIMINAR TODOS LOS LIBROS DEL CARRITO
    cy.request({
      method: 'DELETE',
      url: `https://app.bookdbqa.online/api/shoppingcart/${user.id}`,
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        authorization: token
      }
    }).then((response) => {
      expect(response.status).to.eq(200)
    })

    cy.login(user.name, user.password);
    cy.url().should('include', 'https://app.bookdbqa.online/');
    pageHome.getBookList().contains('Harry Potter and the Chamber of Secrets');
    pageHome.amountCart(0);
    pageHome.addToCart().click();
    pageHome.oneItemCart();
    pageHome.amountCart(1);
    pageHome.buttonShoppingCart().click();
    pageHome.buttonCheckOut().click();
    pageForm.typeNameForm();
    pageForm.address1();
    pageForm.address2();
    pageForm.pin();
    pageForm.state();
    pageHome.buttonPlaceOrder().click();
    pageHome.buttonBook().click();
    pageHome.buttonBookCart().click();

  })
  //---------------------------------------------------------------------------------------------------------------------------------------------

  it('Agregar un libro a favoritos de forma correcta', () => {

    //PRECONDICION PARA ELIMINAR TODOS LOS LIBROS DE FAVORITOS
      cy.request({
        method: 'DELETE',
        url: `https://app.bookdbqa.online/api/Wishlist/${user.id}`,
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          authorization: token
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
      })

      cy.login(user.name, user.password);
      cy.url().should('include', 'https://app.bookdbqa.online/');
      pageHome.clickBook().click();
      pageHome.buttonBookWishlist().click();
      pageHome.clickFavorite().click();
      pageHome.clickWishlist().click();

    });

    //----------------------------------------------------------------------------------------------------------------------------------------------

    it('Ingresar a la categoria Fantasy y seleccionar un libro de forma correcta', () => {
      cy.request({
        method: 'DELETE',
        url: `https://app.bookdbqa.online/api/Wishlist/${user.id}`,
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          authorization: token
        }
      }).then((response) => {
        expect(response.status).to.eq(200)
      })

      cy.login(user.name, user.password);
      cy.url().should('include', 'https://app.bookdbqa.online/');
      pageHome.clickButtonFantasy().click();
      pageHome.clickBookFantasy().click();
      pageHome.clickButtonBookCart().click();

    });


  })

//it.only sirve para ejecutar solo los test con only
//it.skip sirve para no ejecutar los test con skip